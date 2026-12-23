import { randomUUID } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { STARTER_VERIFIED_WORDPACKS } from "@/content/wordlab-starter";
import { compileWordPack } from "./compile";
import { isPubliclyApprovedPack, isWordLabEnabled, WORDLAB_PUBLIC_APPROVALS } from "./config";
import { hashWordPack } from "./content-hash";
import { hostedWordLabSecurityErrors, WORDLAB_CLOSED_TABLES, WORDLAB_OWN_ROW_TABLES, WORDLAB_SECURITY_TABLES } from "./hosted-security";
import { displayOptionLetter, optionShuffleSeed, shuffleOptionsBySeed } from "./option-shuffle";
import {
  buildCandidateReport,
  classifyCandidate,
  normalizeHeadword,
  resolveSpellingVariant,
} from "./ingestion";
import {
  applyAttemptTransition,
  createInitialMastery,
  DEFAULT_SCHEDULING_POLICY,
  type UserSenseMastery,
} from "./learning";
import { buildSentenceSegments, resolveSignalSpans } from "./resonance";
import { gradeActiveRecall, normalizeRecallAnswer, type WordPack } from "./schema";
import { buildDailySession, buildRevengeSession, type SessionExerciseCandidate } from "./session";
import {
  claimedLetterCount,
  formatLetterHint,
  letterHintSlotCount,
  validateWordPack,
} from "./validator";
import {
  ensureWordLabReady,
  getPublicPracticeItems,
  getWordLabDashboard,
  gradePublicPractice,
  revealPublicHint,
  revealSessionHint,
  sanitizeExerciseForClient,
  sessionSummaryCounts,
  startOrResumeWordLabSession,
  submitSessionAnswer,
  updateEditorialWordPackStatus,
  activePublicApprovals,
  wordLabStagingSessionsEnabled,
  wordLabUsesHostedPostgres,
} from "@/server/wordlab";
import { eq } from "drizzle-orm";
import { getDb, profiles } from "@/db/client";
import { wlExercises, wlSenses, wlUserMastery } from "@/db/wordlab-schema";
import { hashPassword } from "@/server/password";

describe("WordLab: Feature flag isolation", () => {
  it("defaults to disabled unless explicitly enabled", () => {
    expect(isWordLabEnabled({})).toBe(false);
    expect(isWordLabEnabled({ WORDLAB_ENABLED: "0" })).toBe(false);
    expect(isWordLabEnabled({ WORDLAB_ENABLED: "1" })).toBe(true);
    expect(isWordLabEnabled({ NEXT_PUBLIC_WORDLAB_ENABLED: "true" })).toBe(true);
    expect(wordLabUsesHostedPostgres({})).toBe(false);
    expect(wordLabUsesHostedPostgres({ DATABASE_URL: "postgresql://example.supabase.co/postgres" })).toBe(true);
    expect(wordLabStagingSessionsEnabled({ WORDLAB_STAGING_SESSIONS: "1", DATABASE_URL: "postgresql://example.supabase.co/postgres" })).toBe(false);
    expect(wordLabStagingSessionsEnabled({ WORDLAB_STAGING_SESSIONS: "1", DATABASE_URL: "postgresql://wordlab@127.0.0.1:54329/wordlab" })).toBe(true);
    expect(activePublicApprovals({ WORDLAB_ISOLATED_PUBLIC: "1", DATABASE_URL: "postgresql://example.supabase.co/postgres" })).toEqual(
      WORDLAB_PUBLIC_APPROVALS,
    );
    expect(activePublicApprovals({})).toEqual(WORDLAB_PUBLIC_APPROVALS);
  });
});

describe("WordLab: Anonymous public practice requires per-sense hash approval", () => {
  it("binds the 100 approved Essential 100 tuples and still withholds starter packs", { timeout: 60_000 }, async () => {
    expect(WORDLAB_PUBLIC_APPROVALS).toHaveLength(100);
    const starter = STARTER_VERIFIED_WORDPACKS[0];
    expect(
      isPubliclyApprovedPack({
        senseId: starter.senseId,
        contentVersion: starter.contentVersion,
        contentHash: hashWordPack(starter),
      }),
    ).toBe(false);
    expect(
      isPubliclyApprovedPack({
        senseId: WORDLAB_PUBLIC_APPROVALS[0].senseId,
        contentVersion: WORDLAB_PUBLIC_APPROVALS[0].contentVersion,
        contentHash: WORDLAB_PUBLIC_APPROVALS[0].contentHash,
      }),
    ).toBe(true);
    expect(await getPublicPracticeItems()).toEqual([]);
    const starterEx = starter.contexts[0].exerciseId;
    expect(await revealPublicHint(starterEx, 1)).toBeNull();
    expect(await gradePublicPractice(starterEx, "a", 0)).toBeNull();
  });

  it("hashes pedagogical content stably and ignores provenance timestamps", () => {
    const a = structuredClone(STARTER_VERIFIED_WORDPACKS[0]);
    const b = structuredClone(STARTER_VERIFIED_WORDPACKS[0]);
    b.provenance.generatedAt = "2099-01-01T00:00:00.000Z";
    b.provenance.runId = "other-run";
    expect(hashWordPack(a)).toBe(hashWordPack(b));
    b.definitionEn = "a different pedagogical definition that is still long enough";
    expect(hashWordPack(a)).not.toBe(hashWordPack(b));
  });
});

describe("WordLab: PDF extraction, normalization, and duplicate handling", () => {
  it("normalizes casing, Unicode, and US/UK spelling variants deterministically", () => {
    expect(normalizeHeadword("  Account   For ")).toBe("account for");
    expect(resolveSpellingVariant("analyse")).toEqual({ canonicalForm: "analyze", spellingVariantOf: "analyze" });
    expect(resolveSpellingVariant("jeopardise")).toEqual({ canonicalForm: "jeopardize", spellingVariantOf: "jeopardize" });
    expect(classifyCandidate("resist to").category).toBe("invalid_or_ambiguous");
    expect(classifyCandidate("account for").category).toBe("phrasal_verb");
    expect(classifyCandidate("although").category).toBe("connector_discourse");
    expect(classifyCandidate("liable").auditFlags).toContain("known_incorrect_source_gloss:liable");
  });

  it("handles duplicate headwords without blindly merging distinct glosses", () => {
    const report = buildCandidateReport(
      [
        { sourceId: 1, pageNumber: 2, rawHeadword: "desert", hasGloss: true, glossSignature: "aaa111" },
        { sourceId: 2, pageNumber: 15, rawHeadword: "Desert", hasGloss: true, glossSignature: "bbb222" },
        { sourceId: 3, pageNumber: 20, rawHeadword: "resist to", hasGloss: true, glossSignature: "ccc333" },
      ],
      { sourceFile: "synthetic.pdf", totalPages: 20 },
    );
    expect(report.distinctNormalizedCount).toBe(2);
    expect(report.repeatedHeadwordCount).toBe(1);
    expect(report.duplicates[0].distinctGlossHint).toBe(true);
    expect(report.knownSourceIssuesFound.some((i) => i.headword === "resist to")).toBe(true);
  });
});

describe("WordLab: WordPack schema, resonance span resolution, and hint leakage", () => {
  it("validates all starter WordPacks cleanly", () => {
    for (const pack of STARTER_VERIFIED_WORDPACKS) {
      const res = validateWordPack(pack);
      expect(res.ok, `${pack.senseId}: ${res.issues.map((i) => i.message).join("; ")}`).toBe(true);
    }
  });

  it("rejects unresolved and ambiguous signal spans deterministically", () => {
    const sentence = "The data shows that data drift weakens the model.";
    const unresolved = resolveSignalSpans(sentence, [
      { id: "s1", type: "collocation", spanText: "nonexistent phrase", role: "Test", explanationTr: "Açıklama metni.", hintLevel: 1 },
    ]);
    expect(unresolved.ok).toBe(false);
    expect(unresolved.issues[0].reason).toBe("not_found");

    const ambiguous = resolveSignalSpans(sentence, [
      { id: "s2", type: "semantic_role", spanText: "data", role: "Tekrar", explanationTr: "Açıklama metni.", hintLevel: 1 },
    ]);
    expect(ambiguous.ok).toBe(false);
    expect(ambiguous.issues[0].reason).toBe("ambiguous_multiple_matches");

    const disambiguated = resolveSignalSpans(sentence, [
      { id: "s2", type: "semantic_role", spanText: "data", occurrence: 1, role: "İkinci geçiş", explanationTr: "Açıklama metni.", hintLevel: 1 },
    ]);
    expect(disambiguated.ok).toBe(true);
    expect(disambiguated.resolved[0].start).toBeGreaterThan(10);
  });

  it("rejects Level-1 hint leakage of target word, Turkish gloss, or direct synonym", () => {
    const clone: WordPack = structuredClone(STARTER_VERIFIED_WORDPACKS[0]);
    clone.contexts[0].hints[0].textTr = "Bu cümlede mitigate veya hafifletmek anlamı aranıyor.";
    const res = validateWordPack(clone);
    expect(res.ok).toBe(false);
    expect(res.issues.some((i) => i.code === "hint1_leaks_target")).toBe(true);
    expect(res.issues.some((i) => i.code === "hint1_leaks_translation")).toBe(true);
  });

  it("normalizes and grades Active Recall deterministically without permissive fuzzy matching", () => {
    expect(normalizeRecallAnswer("  Mitigate. ")).toBe("mitigate");
    expect(gradeActiveRecall("MITIGATE!", ["mitigate"])).toBe(true);
    expect(gradeActiveRecall("mitigates", ["mitigate"])).toBe(false);
    expect(gradeActiveRecall("mitigated", ["mitigate", "mitigated"])).toBe(true);
  });
});

describe("WordLab: Answer key protection", () => {
  it("never leaks answer keys or unrevealed hints in client exercise payloads", () => {
    const pack = STARTER_VERIFIED_WORDPACKS[0];
    const ctx = pack.contexts[0];
    const client = sanitizeExerciseForClient(
      { position: 0, senseId: pack.senseId, exerciseId: ctx.exerciseId, kind: ctx.kind, bucket: "new", isUnseenContext: true },
      { id: ctx.exerciseId, kind: ctx.kind, domain: ctx.domain, payload: ctx },
      0,
      false,
    );
    const serialized = JSON.stringify(client);
    expect(serialized).not.toContain("correctOptionId");
    expect(serialized).not.toContain("distractorNoteTr");
    expect(serialized).not.toContain("fitExplanationTr");
    expect(client.revealedHints).toHaveLength(0);
    expect(client.revealedSignals).toHaveLength(0);
  });

  it("highlights every Essential 100 word_detective target, including packs that omit highlightedSpan", () => {
    const dir = path.join(process.cwd(), "src/content/wordlab/essential-100");
    const files = readdirSync(dir).filter((file) => file.startsWith("wl-") && file.endsWith(".json"));
    expect(files).toHaveLength(100);

    let missingSpanCount = 0;
    for (const file of files) {
      const frozen = JSON.parse(readFileSync(path.join(dir, file), "utf8")) as { pack: WordPack };
      const ctx = frozen.pack.contexts.find((item) => item.kind === "word_detective");
      expect(ctx, file).toBeTruthy();
      if (!ctx!.highlightedSpan) missingSpanCount += 1;

      const client = sanitizeExerciseForClient(
        {
          position: 0,
          senseId: frozen.pack.senseId,
          exerciseId: ctx!.exerciseId,
          kind: "word_detective",
          bucket: "revenge",
          isUnseenContext: true,
        },
        { id: ctx!.exerciseId, kind: ctx!.kind, domain: ctx!.domain, payload: ctx },
        0,
        false,
      );
      const expected = ctx!.highlightedSpan ?? ctx!.targetSurfaceForm;
      expect(client.highlightedSpan, frozen.pack.senseId).toBe(expected);
      expect(JSON.stringify(client)).not.toContain("correctOptionId");

      const segments = buildSentenceSegments(client.sentence, [], {
        visibleHintLevel: 0,
        highlightedSpan: client.highlightedSpan,
      });
      expect(
        segments.some(
          (segment) =>
            segment.isHighlightedTarget && segment.text.toLowerCase() === expected.toLowerCase(),
        ),
        frozen.pack.senseId,
      ).toBe(true);

      const hunt = frozen.pack.contexts.find((item) => item.kind === "context_hunt")!;
      const huntClient = sanitizeExerciseForClient(
        {
          position: 1,
          senseId: frozen.pack.senseId,
          exerciseId: hunt.exerciseId,
          kind: hunt.kind,
          bucket: "revenge",
          isUnseenContext: true,
        },
        { id: hunt.exerciseId, kind: hunt.kind, domain: hunt.domain, payload: hunt },
        0,
        false,
      );
      expect(huntClient.highlightedSpan, frozen.pack.senseId).toBeUndefined();
      expect(huntClient.sentence).toContain("_____");
    }

    expect(missingSpanCount).toBeGreaterThan(0);
  });
});

describe("WordLab: Learning engine, scheduling, demotion, and context exposure", () => {
  it("never counts assisted answers, immediate retries, or micro-reinforcement as independent mastery", () => {
    const day1 = new Date("2026-12-01T10:00:00.000Z");
    let m = createInitialMastery("s1", day1);

    // Assisted correct -> next-day review, NOT independent
    const assisted = applyAttemptTransition(m, {
      senseId: "s1",
      exerciseId: "e1",
      kind: "context_hunt",
      correct: true,
      hintsUsed: 1,
      isFirstAttempt: true,
      now: day1,
      wasUnseenContext: false,
    });
    expect(assisted.countedAsIndependentEvidence).toBe(false);
    expect(assisted.intervalDays).toBe(DEFAULT_SCHEDULING_POLICY.assistedCorrectDays);
    expect(assisted.next.state).toBe("DISCOVERED");

    // Micro-reinforcement -> never independent
    const micro = applyAttemptTransition(assisted.next, {
      senseId: "s1",
      exerciseId: "m1",
      kind: "micro_reinforcement",
      correct: true,
      hintsUsed: 0,
      isFirstAttempt: true,
      now: day1,
      wasUnseenContext: false,
    });
    expect(micro.countedAsIndependentEvidence).toBe(false);
    expect(micro.next.state).toBe("DISCOVERED");
  });

  it("reaches MASTERED only after 3 distinct days with recognition, delayed recall, and unseen transfer, and demotes on failure", () => {
    const d1 = new Date("2026-12-01T10:00:00.000Z");
    const d2 = new Date("2026-12-03T10:00:00.000Z");
    const d3 = new Date("2026-12-07T10:00:00.000Z");
    const d4 = new Date("2026-12-15T10:00:00.000Z");

    let m = createInitialMastery("s1", d1);
    const t1 = applyAttemptTransition(m, {
      senseId: "s1", exerciseId: "ch1", kind: "context_hunt", correct: true, hintsUsed: 0, isFirstAttempt: true, now: d1, wasUnseenContext: false, availableContextIds: ["ch1", "ch2", "wd1", "tr1"],
    });
    expect(t1.intervalDays).toBe(2);
    expect(t1.next.state).toBe("LEARNING");

    const t2 = applyAttemptTransition(t1.next, {
      senseId: "s1", exerciseId: "ar1", kind: "active_recall", correct: true, hintsUsed: 0, isFirstAttempt: true, now: d2, wasUnseenContext: false, availableContextIds: ["ch1", "ch2", "wd1", "tr1"],
    });
    expect(t2.intervalDays).toBe(4);
    expect(t2.next.state).toBe("RETAINED");

    const t3 = applyAttemptTransition(t2.next, {
      senseId: "s1", exerciseId: "tr1", kind: "transfer", correct: true, hintsUsed: 0, isFirstAttempt: true, now: d3, wasUnseenContext: true, availableContextIds: ["ch1", "ch2", "wd1", "tr1"],
    });
    expect(t3.intervalDays).toBe(7);
    expect(t3.next.state).toBe("MASTERED");

    // Subsequent failure demotes MASTERED -> LEARNING
    const t4 = applyAttemptTransition(t3.next, {
      senseId: "s1", exerciseId: "ch2", kind: "context_hunt", correct: false, hintsUsed: 0, isFirstAttempt: true, now: d4, wasUnseenContext: false, availableContextIds: ["ch1", "ch2", "wd1", "tr1"],
    });
    expect(t4.demoted).toBe(true);
    expect(t4.next.state).toBe("LEARNING");
    expect(t4.next.unresolvedMistake).toBe(true);
    expect(t4.next.unseenPoolExhausted).toBe(false);
  });

  it("does not label previously seen transfer context as unseen when pool is exhausted", () => {
    const d1 = new Date("2026-12-01T10:00:00.000Z");
    const m: UserSenseMastery = {
      ...createInitialMastery("s1", d1),
      state: "RETAINED",
      seenExerciseIds: ["ch1", "ch2", "wd1", "tr1"],
    };
    const res = applyAttemptTransition(m, {
      senseId: "s1",
      exerciseId: "tr1",
      kind: "transfer",
      correct: true,
      hintsUsed: 0,
      isFirstAttempt: true,
      now: d1,
      wasUnseenContext: false,
      availableContextIds: ["ch1", "ch2", "wd1", "tr1"],
    });
    expect(res.next.unseenTransferCount).toBe(0);
    expect(res.next.unseenPoolExhausted).toBe(true);
  });
});

describe("WordLab: Session builder (first-day, due priority, revenge)", () => {
  const pool: SessionExerciseCandidate[] = Array.from({ length: 10 }, (_, i) => {
    const senseId = `sense-${i + 1}`;
    return [
      { senseId, exerciseId: `${senseId}-ch1`, kind: "context_hunt" as const, priorityScore: 90 - i },
      { senseId, exerciseId: `${senseId}-wd1`, kind: "word_detective" as const, priorityScore: 90 - i },
      { senseId, exerciseId: `${senseId}-tr1`, kind: "transfer" as const, priorityScore: 90 - i },
      { senseId, exerciseId: `${senseId}-ar1`, kind: "active_recall" as const, priorityScore: 90 - i },
    ];
  }).flat();

  it("handles first-day user with empty review queue by filling 7 new encounters", () => {
    const plan = buildDailySession({ now: new Date("2026-12-09T10:00:00Z"), pool, masteryBySense: new Map() });
    expect(plan.slots.length).toBe(7);
    expect(plan.composition.newCount).toBe(7);
    expect(new Set(plan.slots.map((s) => s.senseId)).size).toBe(7);
  });

  it("prioritizes due reviews and includes transfer challenge when eligible", () => {
    const now = new Date("2026-12-09T10:00:00Z");
    const past = "2026-12-08T00:00:00.000Z";
    const masteryBySense = new Map<string, UserSenseMastery>();
    for (let i = 1; i <= 4; i++) {
      masteryBySense.set(`sense-${i}`, {
        ...createInitialMastery(`sense-${i}`, now),
        state: "LEARNING",
        contextualRecognitionCount: 1,
        seenExerciseIds: [`sense-${i}-ch1`],
        dueAt: past,
      });
    }
    const plan = buildDailySession({ now, pool, masteryBySense });
    expect(plan.slots.length).toBe(7);
    expect(plan.composition.transferCount).toBe(1);
    expect(plan.composition.dueReviewCount).toBe(3);
    expect(plan.composition.newCount).toBe(3);
    expect(plan.slots.filter((slot) => slot.bucket === "transfer").every((slot) => slot.kind === "transfer")).toBe(true);
  });

  it("does not represent a public word_detective example as the unseen transfer slot", () => {
    const now = new Date("2026-12-09T10:00:00Z");
    const masteryBySense = new Map<string, UserSenseMastery>([
      [
        "sense-1",
        {
          ...createInitialMastery("sense-1", now),
          state: "LEARNING",
          contextualRecognitionCount: 1,
          seenExerciseIds: ["sense-1-tr1"],
          dueAt: "2026-12-08T00:00:00.000Z",
        },
      ],
    ]);
    const plan = buildDailySession({ now, pool, masteryBySense });
    expect(plan.slots.some((slot) => slot.bucket === "transfer" && slot.kind === "word_detective")).toBe(false);
    expect(plan.slots.find((slot) => slot.exerciseId === "sense-1-wd1")?.bucket).not.toBe("transfer");
    const exposed = applyAttemptTransition(createInitialMastery("sense-1", now), {
      senseId: "sense-1",
      exerciseId: "sense-1-wd1",
      kind: "word_detective",
      correct: true,
      hintsUsed: 0,
      isFirstAttempt: true,
      now,
      wasUnseenContext: true,
      availableContextIds: ["sense-1-ch1", "sense-1-wd1", "sense-1-tr1"],
    });
    expect(exposed.next.unseenTransferCount).toBe(0);
    expect(exposed.next.contextualRecognitionCount).toBe(1);
  });

  it("builds Revenge Round with alternate context rather than repeating last missed exercise", () => {
    const now = new Date("2026-12-09T10:00:00Z");
    const masteryBySense = new Map<string, UserSenseMastery>([
      [
        "sense-1",
        {
          ...createInitialMastery("sense-1", now),
          state: "DISCOVERED",
          unresolvedMistake: true,
          lastMissedExerciseId: "sense-1-ch1",
          seenExerciseIds: ["sense-1-ch1"],
          lapses: 1,
        },
      ],
    ]);
    const revenge = buildRevengeSession({ pool, masteryBySense });
    expect(revenge.slots.length).toBe(1);
    expect(revenge.slots[0].exerciseId).not.toBe("sense-1-ch1");
  });

  it("queues one alternate-context item for every unresolved mistake and ignores cleared lapses", () => {
    const now = new Date("2026-12-09T10:00:00Z");
    const masteryBySense = new Map<string, UserSenseMastery>();
    for (let i = 1; i <= 4; i++) {
      masteryBySense.set(`sense-${i}`, {
        ...createInitialMastery(`sense-${i}`, now),
        state: "DISCOVERED",
        unresolvedMistake: true,
        lastMissedExerciseId: `sense-${i}-ch1`,
        seenExerciseIds: [`sense-${i}-ch1`],
        lapses: 1,
      });
    }
    masteryBySense.set("sense-5", {
      ...createInitialMastery("sense-5", now),
      state: "LEARNING",
      unresolvedMistake: false,
      lastMissedExerciseId: null,
      seenExerciseIds: ["sense-5-ch1", "sense-5-wd1"],
      lapses: 2,
    });
    const revenge = buildRevengeSession({ pool, masteryBySense });
    expect(revenge.slots).toHaveLength(4);
    expect(new Set(revenge.slots.map((slot) => slot.senseId))).toEqual(new Set(["sense-1", "sense-2", "sense-3", "sense-4"]));
    expect(revenge.slots.every((slot) => slot.exerciseId !== `${slot.senseId}-ch1`)).toBe(true);
  });
});

describe("WordLab: frozen Essential 100 public examples", () => {
  it("keeps PDF word_detective sentences off the unseen-transfer counter and matches frozen hashes", () => {
    const dir = path.join(process.cwd(), "src/content/wordlab/essential-100");
    const index = JSON.parse(readFileSync(path.join(dir, "index.json"), "utf8")) as {
      count: number;
      packs: { senseId: string; contentHash: string; file: string }[];
    };
    expect(index.count).toBe(100);
    expect(index.packs).toHaveLength(100);
    const now = new Date("2026-12-17T00:00:00Z");
    for (const row of index.packs) {
      const frozen = JSON.parse(readFileSync(path.join(dir, row.file), "utf8")) as { pack: WordPack; contentHash: string };
      expect(frozen.contentHash).toBe(row.contentHash);
      expect(hashWordPack(frozen.pack)).toBe(row.contentHash);
      const detective = frozen.pack.contexts.find((ctx) => ctx.kind === "word_detective");
      const transfer = frozen.pack.contexts.find((ctx) => ctx.kind === "transfer");
      expect(detective).toBeTruthy();
      expect(transfer).toBeTruthy();
      expect(detective!.sentence).not.toBe(transfer!.sentence);
      expect(detective!.exerciseId).not.toBe(transfer!.exerciseId);
      const result = applyAttemptTransition(createInitialMastery(frozen.pack.senseId, now), {
        senseId: frozen.pack.senseId,
        exerciseId: detective!.exerciseId,
        kind: "word_detective",
        correct: true,
        hintsUsed: 0,
        isFirstAttempt: true,
        now,
        wasUnseenContext: true,
        availableContextIds: frozen.pack.contexts.map((ctx) => ctx.exerciseId),
      });
      expect(result.next.unseenTransferCount).toBe(0);
    }
    expect(readdirSync(dir).filter((name) => name.endsWith(".json") && name !== "index.json")).toHaveLength(100);
  });
});

describe("WordLab: hosted security catalog", () => {
  it("rejects RLS-only catalogs and accepts the migration's policy and grant shape", () => {
    const bare = WORDLAB_SECURITY_TABLES.map((name) => ({ name, rls: true, policies: [], grants: [] }));
    expect(hostedWordLabSecurityErrors(bare, true).length).toBeGreaterThan(0);
    const ownPolicy = {
      name: "own",
      cmd: "r",
      roles: ["authenticated"],
      qual: "(profile_id = (SELECT auth.uid()))",
    };
    const tables = WORDLAB_SECURITY_TABLES.map((name) => ({
      name,
      rls: true,
      policies: WORDLAB_OWN_ROW_TABLES.includes(name as (typeof WORDLAB_OWN_ROW_TABLES)[number]) ? [ownPolicy] : [],
      grants: WORDLAB_OWN_ROW_TABLES.includes(name as (typeof WORDLAB_OWN_ROW_TABLES)[number])
        ? [{ grantee: "authenticated", privilege: "SELECT" }]
        : [],
    }));
    expect(hostedWordLabSecurityErrors(tables, true)).toEqual([]);
    const leaked = tables.map((table) =>
      WORDLAB_CLOSED_TABLES.includes(table.name as (typeof WORDLAB_CLOSED_TABLES)[number])
        ? { ...table, grants: [{ grantee: "anon", privilege: "SELECT" }] }
        : table,
    );
    expect(hostedWordLabSecurityErrors(leaked, true).some((error) => error.includes("grants SELECT"))).toBe(true);
  });
});

describe("WordLab: Deterministic quality gates", () => {
  it("formats letter hints so slot count matches claimed letter count and stays within 40 chars", () => {
    const hint = formatLetterHint("conclusive");
    expect(hint.length).toBeLessThanOrEqual(40);
    expect(letterHintSlotCount(hint)).toBe(10);
    expect(claimedLetterCount(hint)).toBe(10);
    expect(formatLetterHint("stem from").length).toBeLessThanOrEqual(40);
    expect(formatLetterHint("inadvertently").length).toBeLessThanOrEqual(40);
    for (const surface of ["induce", "predominantly", "account for", "well-being", "scarcity", "corroborate"]) {
      const compiled = formatLetterHint(surface);
      const letters = surface.replace(/[^A-Za-z]/g, "").length;
      expect(compiled.length).toBeLessThanOrEqual(40);
      expect(letterHintSlotCount(compiled)).toBe(letters);
      expect(claimedLetterCount(compiled)).toBe(letters);
    }
  });

  it("overwrites the actual failed Writer letter hints before validation", () => {
    const failed = [
      { lemma: "induce", variants: ["induce"], writer: "i_ _ _ _ _ e (6 harf)" },
      { lemma: "feasible", variants: ["feasible"], writer: "f_______e" },
      { lemma: "predominantly", variants: ["predominantly", "mainly", "chiefly"], writer: "p___________" },
      { lemma: "corroborate", variants: ["corroborated", "corroborates", "corroborate"], writer: "c_________ (12 harf)" },
      { lemma: "coherent", variants: ["coherent"], writer: "c _ _ _ _ _ _ _ _ (10 harf)" },
      { lemma: "scarcity", variants: ["scarcity"], writer: "s _ _ _ _ _ _ _ y" },
    ];
    for (const row of failed) {
      const pack = structuredClone(STARTER_VERIFIED_WORDPACKS[0]);
      pack.lemma = row.lemma;
      pack.activeRecall.acceptedVariants = row.variants;
      pack.activeRecall.letterHint = row.writer;
      const before = validateWordPack(pack);
      expect(before.issues.some((i) => i.code.startsWith("letter_hint"))).toBe(true);
      const compiled = compileWordPack(pack);
      const after = validateWordPack(compiled);
      expect(after.issues.filter((i) => i.code.startsWith("letter_hint"))).toEqual([]);
      expect(compiled.contexts.map((c) => c.sentence)).toEqual(pack.contexts.map((c) => c.sentence));
    }
  });

  it("rejects inflection distractors, overlapping transfer domains, identical cloze sets, and AR frame mismatches", () => {
    const morph: WordPack = structuredClone(STARTER_VERIFIED_WORDPACKS[0]);
    const morphDistractor = morph.contexts[0].options.find((o) => o.id !== morph.contexts[0].correctOptionId);
    if (!morphDistractor) throw new Error("missing distractor");
    morphDistractor.text = `${morph.lemma}d`;
    const morphRes = validateWordPack(morph);
    expect(morphRes.issues.some((i) => i.code === "inflection_distractor")).toBe(true);

    const overlap: WordPack = structuredClone(STARTER_VERIFIED_WORDPACKS[0]);
    const hunt = overlap.contexts.find((c) => c.kind === "context_hunt");
    const transfer = overlap.contexts.find((c) => c.kind === "transfer");
    if (!hunt || !transfer) throw new Error("missing hunt/transfer");
    transfer.domain = hunt.domain;
    const overlapRes = validateWordPack(overlap);
    const overlapIssue = overlapRes.issues.find((i) => i.code === "transfer_domain_overlaps_hunt");
    expect(overlapIssue?.severity).toBe("warning");
    expect(overlapRes.ok).toBe(true);

    const identical: WordPack = structuredClone(STARTER_VERIFIED_WORDPACKS[0]);
    const huntCtx = identical.contexts.find((c) => c.kind === "context_hunt");
    const transferCtx = identical.contexts.find((c) => c.kind === "transfer");
    if (!huntCtx || !transferCtx) throw new Error("missing hunt/transfer");
    transferCtx.options = huntCtx.options.map((o) => ({ ...o }));
    transferCtx.correctOptionId = huntCtx.correctOptionId;
    transferCtx.targetSurfaceForm = huntCtx.targetSurfaceForm;
    const identicalRes = validateWordPack(identical);
    expect(identicalRes.issues.some((i) => i.code === "identical_distractor_set")).toBe(true);

    const recall: WordPack = structuredClone(STARTER_VERIFIED_WORDPACKS[0]);
    recall.activeRecall.promptSentence = "Researchers tried to _____ the long-term harm without naming the lemma.";
    recall.activeRecall.acceptedVariants = ["mitigated"];
    recall.activeRecall.letterHint = formatLetterHint("mitigated");
    const recallRes = validateWordPack(recall);
    expect(recallRes.issues.some((i) => i.code === "recall_variant_frame_mismatch")).toBe(true);

    const letter: WordPack = structuredClone(STARTER_VERIFIED_WORDPACKS[0]);
    letter.activeRecall.letterHint = "c _ _ _ (10 harf)";
    const letterRes = validateWordPack(letter);
    expect(letterRes.issues.some((i) => i.code === "letter_hint_count_mismatch" || i.code === "letter_hint_slot_mismatch")).toBe(true);
  });
});

describe("WordLab: Runtime option shuffling", () => {
  it("shuffles once per attempt seed, grades by stable option ids, and preserves H3 elimination", () => {
    const pack = STARTER_VERIFIED_WORDPACKS[0];
    const ctx = pack.contexts[0];
    const slot = {
      position: 0,
      senseId: pack.senseId,
      exerciseId: ctx.exerciseId,
      kind: ctx.kind,
      bucket: "new" as const,
      isUnseenContext: true,
    };
    const payload = { id: ctx.exerciseId, kind: ctx.kind, domain: ctx.domain, payload: ctx };
    const seedA = optionShuffleSeed("session-a", ctx.exerciseId);
    const seedB = optionShuffleSeed("session-b", ctx.exerciseId);
    const first = sanitizeExerciseForClient(slot, payload, 3, false, seedA);
    const again = sanitizeExerciseForClient(slot, payload, 3, false, seedA);
    const otherAttempt = sanitizeExerciseForClient(slot, payload, 3, false, seedB);
    const unshuffled = sanitizeExerciseForClient(slot, payload, 0, false);

    expect(first.options?.map((o) => o.id)).toEqual(again.options?.map((o) => o.id));
    expect(new Set(first.options?.map((o) => o.id))).toEqual(new Set(ctx.options.map((o) => o.id)));
    expect(first.options?.some((o) => o.id !== ctx.options[first.options!.indexOf(o)]?.id)).toBe(true);
    expect(otherAttempt.options?.map((o) => o.id).join(",")).not.toBe(first.options?.map((o) => o.id).join(","));
    expect(unshuffled.options?.map((o) => o.id)).toEqual(ctx.options.map((o) => o.id));

    const eliminated = ctx.hints.find((h) => h.level === 3)?.eliminatedOptionId;
    expect(eliminated).toBeTruthy();
    expect(eliminated).not.toBe(ctx.correctOptionId);
    expect(first.revealedHints.some((h) => h.eliminatedOptionId === eliminated)).toBe(true);
    expect(first.options?.some((o) => o.id === eliminated)).toBe(true);
    expect(JSON.stringify(first)).not.toContain("correctOptionId");
    expect(displayOptionLetter(0)).toBe("A");
    expect(displayOptionLetter(4)).toBe("E");
  });

  it("shuffles 2-option micro-reinforcements by attempt so static key a is not always first", () => {
    const micros = STARTER_VERIFIED_WORDPACKS.flatMap((pack) => pack.microReinforcements);
    expect(micros.length).toBeGreaterThan(0);
    expect(micros.every((m) => m.correctOptionId === "a" && m.options[0]?.id === "a")).toBe(true);
    const flipped = micros.filter((m) => {
      const shuffled = shuffleOptionsBySeed(m.options, optionShuffleSeed("session-micro", m.exerciseId));
      return shuffled[0]?.id !== "a";
    });
    expect(flipped.length).toBeGreaterThan(0);
    const sameSeed = shuffleOptionsBySeed(micros[0]!.options, optionShuffleSeed("session-micro", micros[0]!.exerciseId));
    const again = shuffleOptionsBySeed(micros[0]!.options, optionShuffleSeed("session-micro", micros[0]!.exerciseId));
    expect(sameSeed.map((o) => o.id)).toEqual(again.map((o) => o.id));
  });
});

describe("WordLab: Server persistence, idempotency, and user isolation", () => {
  it("enforces idempotent submissions, server hint tracking, and strict user isolation", { timeout: 60_000 }, async () => {
    const db = await getDb();
    const userA = randomUUID();
    const userB = randomUUID();
    await db.insert(profiles).values([
      { id: userA, email: `wla-${userA.slice(0, 8)}@test.local`, passwordHash: hashPassword("secret123"), role: "learner", onboardingCompleted: true },
      { id: userB, email: `wlb-${userB.slice(0, 8)}@test.local`, passwordHash: hashPassword("secret123"), role: "learner", onboardingCompleted: true },
    ]);

    await ensureWordLabReady();
    const seeded = await db.select().from(wlSenses);
    const starters = seeded.filter((row) => row.id.startsWith("wl-starter-"));
    expect(starters.length).toBe(STARTER_VERIFIED_WORDPACKS.length);
    expect(starters.filter((row) => !row.reviewedBy).every((row) => row.status === "staging")).toBe(true);

    for (const pack of STARTER_VERIFIED_WORDPACKS) {
      await updateEditorialWordPackStatus(pack.senseId, "published", userA, "test editorial publish");
    }

    const sessionA = await startOrResumeWordLabSession(userA, "daily");
    expect(sessionA.exercises.length).toBeGreaterThan(0);
    const firstEx = sessionA.exercises[0];

    // User B cannot reveal hint or submit into User A's session
    const crossHint = await revealSessionHint(userB, sessionA.sessionId, firstEx.exerciseId, 1);
    expect("error" in crossHint).toBe(true);
    const crossSubmit = await submitSessionAnswer({
      profileId: userB,
      sessionId: sessionA.sessionId,
      exerciseId: firstEx.exerciseId,
      submittedResponse: "a",
      durationMs: 1200,
      idempotencyKey: `cross-${randomUUID()}`,
    });
    expect(crossSubmit.error).toBeTruthy();

    // User A requests Level-1 hint -> persisted server-side
    const hintRes = await revealSessionHint(userA, sessionA.sessionId, firstEx.exerciseId, 1);
    expect("hintsUsed" in hintRes && hintRes.hintsUsed).toBe(1);

    // User A submits with an idempotencyKey twice -> second call is duplicate, does not double-count
    const idemKey = `idem-${randomUUID()}`;
    const sub1 = await submitSessionAnswer({
      profileId: userA,
      sessionId: sessionA.sessionId,
      exerciseId: firstEx.exerciseId,
      submittedResponse: "a",
      durationMs: 2500,
      idempotencyKey: idemKey,
    });
    expect(sub1.error).toBeUndefined();
    expect(sub1.duplicate).toBe(false);
    expect(sub1.feedback?.hintsUsed).toBe(1); // server-authoritative!
    expect(sub1.feedback?.countedIndependent).toBe(false); // assisted!

    const sub2 = await submitSessionAnswer({
      profileId: userA,
      sessionId: sessionA.sessionId,
      exerciseId: firstEx.exerciseId,
      submittedResponse: "a",
      durationMs: 2500,
      idempotencyKey: idemKey,
    });
    expect(sub2.duplicate).toBe(true);

    const otherKey = await submitSessionAnswer({
      profileId: userA,
      sessionId: sessionA.sessionId,
      exerciseId: firstEx.exerciseId,
      submittedResponse: "b",
      durationMs: 800,
      idempotencyKey: `other-${randomUUID()}`,
    });
    expect(otherKey.duplicate).toBe(true);
    expect(otherKey.feedback?.correct).toBe(sub1.feedback?.correct);

    const dashA = await getWordLabDashboard(userA);
    const dashB = await getWordLabDashboard(userB);
    expect(dashA.totalAttempts).toBe(1);
    expect(dashB.totalAttempts).toBe(0);
    expect(await getPublicPracticeItems()).toEqual([]);
  });
});

describe("WordLab: Session summary persistence", () => {
  it("counts independent, assisted, incorrect, and micro attempts the same way the player does", () => {
    expect(
      sessionSummaryCounts([
        { kind: "context_hunt", correct: true, countedIndependent: true },
        { kind: "word_detective", correct: true, countedIndependent: false },
        { kind: "transfer", correct: false, countedIndependent: false },
        { kind: "micro_reinforcement", correct: true, countedIndependent: false },
      ]),
    ).toEqual({ independentCorrectCount: 1, assistedCorrectCount: 1 });
  });

  it("returns persisted independent and assisted counts after resume, including duplicates", { timeout: 60_000 }, async () => {
    const db = await getDb();
    const userId = randomUUID();
    await db.insert(profiles).values({
      id: userId,
      email: `wls-${userId.slice(0, 8)}@test.local`,
      passwordHash: hashPassword("secret123"),
      role: "learner",
      onboardingCompleted: true,
    });

    await ensureWordLabReady();
    for (const pack of STARTER_VERIFIED_WORDPACKS) {
      await updateEditorialWordPackStatus(pack.senseId, "published", userId, "test editorial publish");
    }

    const started = await startOrResumeWordLabSession(userId, "daily");
    expect(started.independentCorrectCount).toBe(0);
    expect(started.assistedCorrectCount).toBe(0);
    expect(started.exercises.length).toBeGreaterThanOrEqual(3);

    const answerFor = async (exerciseId: string, wantCorrect: boolean) => {
      const rows = await db.select().from(wlExercises).where(eq(wlExercises.id, exerciseId)).limit(1);
      const payload = rows[0]!.payload as {
        correctOptionId?: string;
        acceptedVariants?: string[];
        options?: Array<{ id: string }>;
      };
      if (rows[0]!.kind === "active_recall") {
        return wantCorrect ? payload.acceptedVariants![0]! : "not-the-lemma";
      }
      if (wantCorrect) return payload.correctOptionId!;
      return payload.options!.find((option) => option.id !== payload.correctOptionId)!.id;
    };

    const assistedEx = started.exercises[0]!;
    const independentEx = started.exercises[1]!;
    const incorrectEx = started.exercises[2]!;

    const hintRes = await revealSessionHint(userId, started.sessionId, assistedEx.exerciseId, 1);
    expect("hintsUsed" in hintRes && hintRes.hintsUsed).toBe(1);

    const assistedKey = `sum-assisted-${randomUUID()}`;
    const assistedSubmit = await submitSessionAnswer({
      profileId: userId,
      sessionId: started.sessionId,
      exerciseId: assistedEx.exerciseId,
      submittedResponse: await answerFor(assistedEx.exerciseId, true),
      durationMs: 1800,
      idempotencyKey: assistedKey,
    });
    expect(assistedSubmit.duplicate).toBe(false);
    expect(assistedSubmit.feedback?.correct).toBe(true);
    expect(assistedSubmit.feedback?.countedIndependent).toBe(false);

    const afterAssisted = await startOrResumeWordLabSession(userId, "daily");
    expect(afterAssisted.sessionId).toBe(started.sessionId);
    expect(afterAssisted.correctCount).toBe(1);
    expect(afterAssisted.independentCorrectCount).toBe(0);
    expect(afterAssisted.assistedCorrectCount).toBe(1);

    const duplicateSameKey = await submitSessionAnswer({
      profileId: userId,
      sessionId: started.sessionId,
      exerciseId: assistedEx.exerciseId,
      submittedResponse: await answerFor(assistedEx.exerciseId, true),
      durationMs: 1800,
      idempotencyKey: assistedKey,
    });
    expect(duplicateSameKey.duplicate).toBe(true);

    const duplicateOtherKey = await submitSessionAnswer({
      profileId: userId,
      sessionId: started.sessionId,
      exerciseId: assistedEx.exerciseId,
      submittedResponse: await answerFor(assistedEx.exerciseId, false),
      durationMs: 900,
      idempotencyKey: `sum-assisted-other-${randomUUID()}`,
    });
    expect(duplicateOtherKey.duplicate).toBe(true);

    const afterDuplicate = await startOrResumeWordLabSession(userId, "daily");
    expect(afterDuplicate.correctCount).toBe(1);
    expect(afterDuplicate.independentCorrectCount).toBe(0);
    expect(afterDuplicate.assistedCorrectCount).toBe(1);

    const independentSubmit = await submitSessionAnswer({
      profileId: userId,
      sessionId: started.sessionId,
      exerciseId: independentEx.exerciseId,
      submittedResponse: await answerFor(independentEx.exerciseId, true),
      durationMs: 1600,
      idempotencyKey: `sum-independent-${randomUUID()}`,
    });
    expect(independentSubmit.feedback?.correct).toBe(true);
    expect(independentSubmit.feedback?.countedIndependent).toBe(true);

    const incorrectSubmit = await submitSessionAnswer({
      profileId: userId,
      sessionId: started.sessionId,
      exerciseId: incorrectEx.exerciseId,
      submittedResponse: await answerFor(incorrectEx.exerciseId, false),
      durationMs: 1400,
      idempotencyKey: `sum-incorrect-${randomUUID()}`,
    });
    expect(incorrectSubmit.feedback?.correct).toBe(false);
    expect(incorrectSubmit.feedback?.countedIndependent).toBe(false);

    const resumed = await startOrResumeWordLabSession(userId, "daily");
    expect(resumed.completedCount).toBe(3);
    expect(resumed.correctCount).toBe(2);
    expect(resumed.independentCorrectCount).toBe(1);
    expect(resumed.assistedCorrectCount).toBe(1);
    expect(resumed.independentCorrectCount + resumed.assistedCorrectCount).toBe(resumed.correctCount);
  });
});

describe("WordLab: Revenge round tracks every unresolved mistake", () => {
  it("starts a new revenge round for later mistakes instead of replaying a finished one-item session", { timeout: 60_000 }, async () => {
    const db = await getDb();
    const userId = randomUUID();
    await db.insert(profiles).values({
      id: userId,
      email: `wlr-${userId.slice(0, 8)}@test.local`,
      passwordHash: hashPassword("secret123"),
      role: "learner",
      onboardingCompleted: true,
    });

    await ensureWordLabReady();
    const published = await db.select().from(wlSenses);
    const frozen = published.filter((row) => row.status === "published" && !row.id.startsWith("wl-starter-"));
    if (frozen.length === 0) {
      for (const pack of STARTER_VERIFIED_WORDPACKS) {
        await updateEditorialWordPackStatus(pack.senseId, "published", userId, "test editorial publish");
      }
    }

    const active = (await db.select().from(wlSenses)).filter((row) => row.status === "published");
    const frozenActive = active.filter((row) => !row.id.startsWith("wl-starter-"));
    const senses = (frozenActive.length > 0 ? frozenActive : active).slice(0, 4);
    expect(senses).toHaveLength(4);

    const exercises = await db.select().from(wlExercises);
    const markMiss = async (senseId: string) => {
      const missed = exercises.find((row) => row.senseId === senseId && row.kind === "context_hunt");
      expect(missed).toBeTruthy();
      await db
        .insert(wlUserMastery)
        .values({
          profileId: userId,
          senseId,
          state: "DISCOVERED",
          seenExerciseIds: [missed!.id],
          lapses: 1,
          unresolvedMistake: true,
          lastMissedExerciseId: missed!.id,
          dueAt: new Date(),
        })
        .onConflictDoUpdate({
          target: [wlUserMastery.profileId, wlUserMastery.senseId],
          set: {
            state: "DISCOVERED",
            seenExerciseIds: [missed!.id],
            lapses: 1,
            unresolvedMistake: true,
            lastMissedExerciseId: missed!.id,
            dueAt: new Date(),
          },
        });
    };

    await markMiss(senses[0]!.id);
    const firstRound = await startOrResumeWordLabSession(userId, "revenge");
    expect(firstRound.exercises).toHaveLength(1);
    expect(firstRound.exercises[0]!.senseId).toBe(senses[0]!.id);

    const firstExercise = firstRound.exercises[0]!;
    const payloadRows = await db.select().from(wlExercises).where(eq(wlExercises.id, firstExercise.exerciseId)).limit(1);
    const payload = payloadRows[0]!.payload as { correctOptionId?: string; options?: Array<{ id: string }>; acceptedVariants?: string[] };
    const wrong =
      payloadRows[0]!.kind === "active_recall"
        ? "not-the-lemma"
        : payload.options!.find((option) => option.id !== payload.correctOptionId)!.id;
    const submit = await submitSessionAnswer({
      profileId: userId,
      sessionId: firstRound.sessionId,
      exerciseId: firstExercise.exerciseId,
      submittedResponse: wrong,
      durationMs: 1100,
      idempotencyKey: `revenge-first-${randomUUID()}`,
    });
    expect(submit.feedback?.correct).toBe(false);
    expect(submit.sessionCompleted).toBe(true);

    for (const sense of senses.slice(1)) {
      await markMiss(sense.id);
    }

    const dash = await getWordLabDashboard(userId);
    expect(dash.unresolvedMistakesCount).toBe(4);
    expect(dash.revengeSession).toBeNull();

    const secondRound = await startOrResumeWordLabSession(userId, "revenge");
    expect(secondRound.sessionId).not.toBe(firstRound.sessionId);
    expect(secondRound.status).toBe("active");
    expect(secondRound.exercises).toHaveLength(4);
    expect(new Set(secondRound.exercises.map((exercise) => exercise.senseId))).toEqual(new Set(senses.map((sense) => sense.id)));
    for (const exercise of secondRound.exercises) {
      const missed = exercises.find((row) => row.senseId === exercise.senseId && row.kind === "context_hunt");
      expect(exercise.exerciseId).not.toBe(missed!.id);
    }
  });
});
