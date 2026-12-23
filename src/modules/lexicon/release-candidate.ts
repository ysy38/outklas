import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { isPubliclyApprovedPack, WORDLAB_PUBLIC_APPROVALS } from "@/modules/wordlab/config";
import { hashWordPack } from "@/modules/wordlab/content-hash";
import type { WordPack } from "@/modules/wordlab/schema";
import { ESSENTIAL_100_SPECS, ESSENTIAL_100_UNITS } from "./essential-100";
import { ESSENTIAL_100_EXAMPLE_TRANSLATIONS_TR } from "./essential-100-translations";
import { buildCampaignUrl } from "./marketing";
import { renderVocabularyGuideHtml } from "./pdf-template";
import { collectionManifestSchema, type CollectionManifest, type PublishableVocabEntry } from "./publishing";
import { OEWN_2025_PROVENANCE } from "./wordnet";

export const RELEASE_CANDIDATE_WATERMARK =
  "İÇ YAYIN ADAYI (RC-1) · 100 DOĞRULANMIŞ ANLAM · YAYINLANMAMIŞ İÇERİK";

const SIGNAL_TYPE_LABELS_TR: Record<string, string> = {
  discourse_relation: "Söylem ilişkisi",
  semantic_polarity: "Anlamsal yön",
  collocation: "Eşdizim ipucu",
  semantic_role: "Anlamsal rol",
  syntactic_constraint: "Sözdizimi ipucu",
  selectional_constraint: "Bağlam kısıtı",
  contextual_meaning_evidence: "Bağlamsal kanıt",
};

type FrozenIndex = {
  generatedAt: string;
  count: number;
  packs: {
    senseId: string;
    lemma: string;
    pos: string;
    senseKey: string;
    contentVersion: string;
    contentHash: string;
    file: string;
  }[];
};

type FrozenPackRecord = {
  senseId: string;
  contentVersion: string;
  contentHash: string;
  pack: WordPack;
};

function normalizeConfusableTerm(lemma: string, rawTerm: string): string {
  const escaped = lemma.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const stripped = rawTerm.replace(new RegExp(`^${escaped}\\s+vs\\.?\\s+`, "i"), "").trim();
  return stripped || rawTerm.trim();
}

function normalizeDefinitionTr(rawDefTr: string): string {
  return rawDefTr.trim().replace(/\.$/, "");
}

/**
 * Presentation-layer student-facing distinction overrides for senses whose raw pack
 * semanticRelation contains internal author notes (e.g. `senseId` / `wl-*` IDs).
 * Keeps frozen RAW pack hashes untouched while ensuring clean student-facing PDF copy.
 */
const PUBLIC_CONFUSABLE_OVERRIDES: Readonly<Record<string, { term: string; distinctionTr: string }>> = {
  "wl-account-for-mwe-explain": {
    term: "account for (oran oluşturmak)",
    distinctionTr:
      "Burada bir olgunun nedenini açıklamak anlamında kullanılır; yüzde veya pay bildiren bağlamlardaki 'oran oluşturmak' anlamı ayrı bir kullanım olarak ele alınır.",
  },
  "wl-account-for-mwe-constitute": {
    term: "account for (açıklamak)",
    distinctionTr:
      "Burada bir toplamın belirli bir payını veya oranını oluşturmak anlamında kullanılır; bir olgunun nedenini izah eden 'açıklamak' anlamından bağlamdaki nicel verilerle ayrılır.",
  },
};

function selectBestConfusable(
  senseId: string,
  lemma: string,
  relations: WordPack["semanticRelations"],
): PublishableVocabEntry["confusableNote"] {
  if (PUBLIC_CONFUSABLE_OVERRIDES[senseId]) {
    return PUBLIC_CONFUSABLE_OVERRIDES[senseId];
  }
  if (!relations || relations.length === 0) return undefined;
  const picked =
    relations.find((r) => r.relation === "nuance_pair") ??
    relations.find((r) => r.relation === "contrast") ??
    relations.find((r) => r.relation === "antonym") ??
    relations.find((r) => r.relation === "near_synonym");
  if (!picked) return undefined;
  return {
    term: normalizeConfusableTerm(lemma, picked.term),
    distinctionTr: picked.nuanceTr.trim(),
  };
}

export type ReleaseCandidateBundle = {
  manifest: CollectionManifest;
  entries: PublishableVocabEntry[];
  excludedTransferSentences: string[];
  excludedRecallSentences: string[];
  verifiedCount: number;
  verifiedHashes: Record<string, string>;
  verifiedVersions: Record<string, string>;
};

/**
 * Loads the 100 exact-version verified Essential 100 frozen packs from
 * `src/content/wordlab/essential-100/` and constructs sanitized public-guide
 * entries for the watermarked internal Release Candidate PDF.
 *
 * Security & pedagogical invariants (fail-closed):
 * - Recomputes SHA-256 `hashWordPack(pack)` for every pack and asserts exact match
 *   against both `index.json` and the file record.
 * - Asserts exact 100/100 1:1 coverage of `ESSENTIAL_100_SPECS`.
 * - Consumes ONLY `word_detective` contexts (NEVER `transfer` or `activeRecall`).
 * - Requires curated Turkish translations (`ESSENTIAL_100_EXAMPLE_TRANSLATIONS_TR`) for all 100 entries.
 * - Keeps `manifest.editorialStatus = "proposed"` (unpublished internal RC).
 */
export function loadEssential100ReleaseCandidate(rootDir: string): ReleaseCandidateBundle {
  const freezeDir = path.join(rootDir, "src", "content", "wordlab", "essential-100");
  const indexPath = path.join(freezeDir, "index.json");
  if (!existsSync(indexPath)) {
    throw new Error(`Frozen Essential 100 index not found: ${indexPath}`);
  }

  const index = JSON.parse(readFileSync(indexPath, "utf8")) as FrozenIndex;
  if (index.count !== 100 || index.packs.length !== 100) {
    throw new Error(`Expected 100 frozen Essential 100 packs, found ${index.packs.length}.`);
  }

  const indexBySenseId = new Map(index.packs.map((p) => [p.senseId, p]));
  const unitTitleByNum = new Map(ESSENTIAL_100_UNITS.map((u) => [u.unitNumber, u.titleTr]));

  const entries: PublishableVocabEntry[] = [];
  const excludedTransferSentences: string[] = [];
  const excludedRecallSentences: string[] = [];
  const verifiedHashes: Record<string, string> = {};
  const verifiedVersions: Record<string, string> = {};

  for (const spec of ESSENTIAL_100_SPECS) {
    const idxEntry = indexBySenseId.get(spec.senseId);
    if (!idxEntry) {
      throw new Error(`Missing frozen pack for canonical Essential 100 sense: ${spec.senseId}`);
    }

    const packPath = path.join(freezeDir, idxEntry.file);
    if (!existsSync(packPath)) {
      throw new Error(`Frozen pack file missing on disk: ${packPath}`);
    }

    const record = JSON.parse(readFileSync(packPath, "utf8")) as FrozenPackRecord;
    const pack = record.pack;
    const computedHash = hashWordPack(pack);
    if (computedHash !== idxEntry.contentHash || computedHash !== record.contentHash) {
      throw new Error(
        `Hash mismatch for ${spec.senseId}: computed=${computedHash}, index=${idxEntry.contentHash}, record=${record.contentHash}`,
      );
    }
    verifiedHashes[spec.senseId] = computedHash;
    verifiedVersions[spec.senseId] = pack.contentVersion;

    // Collect reserved contexts explicitly so we can assert zero leakage in rendered output.
    for (const ctx of pack.contexts) {
      if (ctx.kind === "transfer") {
        excludedTransferSentences.push(ctx.sentence);
        excludedTransferSentences.push(ctx.sentence.replace("_____", ctx.targetSurfaceForm));
      }
    }
    if (pack.activeRecall?.promptSentence) {
      excludedRecallSentences.push(pack.activeRecall.promptSentence);
    }

    // Strictly use `word_detective` public teaching example (NEVER `transfer`).
    const wd = pack.contexts.find((c) => c.kind === "word_detective");
    if (!wd) {
      throw new Error(`Missing word_detective context in ${spec.senseId}`);
    }
    if (wd.sentence.includes("_____")) {
      throw new Error(`Unexpected cloze blank in word_detective sentence for ${spec.senseId}`);
    }
    if (!wd.sentence.toLowerCase().includes(wd.targetSurfaceForm.toLowerCase())) {
      throw new Error(
        `Target surface form "${wd.targetSurfaceForm}" not found in word_detective sentence for ${spec.senseId}`,
      );
    }

    const exampleTr = ESSENTIAL_100_EXAMPLE_TRANSLATIONS_TR[spec.senseId];
    if (!exampleTr || exampleTr.trim().length < 15) {
      throw new Error(`Missing or invalid Turkish example translation for ${spec.senseId}`);
    }

    entries.push({
      senseId: pack.senseId,
      unitNumber: spec.unitNumber,
      unitTitleTr: unitTitleByNum.get(spec.unitNumber),
      lemma: pack.lemma,
      pos: pack.pos,
      senseKey: pack.senseKey,
      polarity: pack.polarity,
      definitionEn: pack.definitionEn.trim(),
      definitionTr: normalizeDefinitionTr(pack.definitionTr),
      targetSurfaceForm: wd.targetSurfaceForm,
      academicExampleEn: wd.sentence.trim(),
      academicExampleTr: exampleTr.trim(),
      signals: wd.signals.slice(0, 3).map((s) => ({
        spanText: s.spanText,
        role: SIGNAL_TYPE_LABELS_TR[s.type] ?? "Bağlamsal ipucu",
        explanationTr: s.explanationTr.trim(),
      })),
      collocations: pack.collocations.slice(0, 3).map((c) => ({
        phrase: c.phrase,
        meaningTr: c.meaningTr,
        exampleEn: c.exampleEn,
      })),
      confusableNote: selectBestConfusable(pack.senseId, pack.lemma, pack.semanticRelations),
      sourceApprovalStatus: "approved",
    });
  }

  const ctaDestination = buildCampaignUrl("/kelime", {
    channel: "pdf_referral",
    campaign: "essential-100",
    content: "cover_cta",
  });

  const manifest = collectionManifestSchema.parse({
    collectionId: "essential-100",
    version: "1.0.0-rc1",
    editorialStatus: "proposed",
    title: "YDS & YÖKDİL için 100 Akademik Kelime",
    subtitle: "10 tematik ünite. Ezberin ötesinde, bağlamdan anlam çıkarma.",
    selectedSenseIds: entries.map((e) => e.senseId),
    theme: "outklas-editorial-light",
    layout: "a4-single-card",
    targetExam: "YDS / e-YDS / YÖKDİL",
    domain: "general_academic",
    attributionRequirements: {
      includeWordNetCcBy4: true,
      wordnetNotice: OEWN_2025_PROVENANCE.attribution,
      modificationDisclosure: OEWN_2025_PROVENANCE.modificationDisclosure,
      osymDisclaimer:
        "Outklas bağımsız bir eğitim platformudur; ÖSYM ile herhangi bir kurumsal bağlantısı yoktur. Hiçbir telifli sınav sorusu veya metni yeniden yayımlanmamıştır.",
    },
    ctaDestination,
    campaign: {
      channel: "pdf_referral",
      campaign: "essential-100",
      content: "essential_100_rc1",
    },
  });

  return {
    manifest,
    entries,
    excludedTransferSentences,
    excludedRecallSentences,
    verifiedCount: entries.length,
    verifiedHashes,
    verifiedVersions,
  };
}

const FORBIDDEN_INTERNAL_MARKERS = [
  "contentHash",
  "senseId",
  "wl-account-for-",
  "bu pack",
  "editorial-release-closure",
  "distractorNoteTr",
  "eliminatedOptionId",
  "acceptedVariants",
  "blindResults",
  "frc-001",
  "frc-002",
  "frc-003",
  "frc-004",
  "frc-005",
  "recovery_accepted_pending_pub",
];

const FORBIDDEN_PUBLIC_WATERMARK_MARKERS = [
  "RC-1",
  "1.0.0-rc1",
  "İÇ YAYIN ADAYI",
  "YAYINLANMAMIŞ",
  "İÇ ÖNİZLEME",
  "Önizleme Durumu",
  "TASARIM ÖNİZLEMESİ",
  "STRES TESTİ",
  'class="demo-note"',
  'class="attr-watermark"',
];

function assertNoContentOrMetadataLeaks(
  html: string,
  bundle: Pick<ReleaseCandidateBundle, "excludedTransferSentences" | "excludedRecallSentences">,
  label: string,
) {
  const normalizedHtml = html.toLowerCase();

  for (const transferSentence of bundle.excludedTransferSentences) {
    const snippet = transferSentence.slice(0, 60).toLowerCase();
    if (snippet.length >= 20 && normalizedHtml.includes(snippet)) {
      throw new Error(`SECURITY GATE FAILED: Reserved transfer context leaked into ${label}: "${snippet}"`);
    }
  }

  for (const recallSentence of bundle.excludedRecallSentences) {
    const snippet = recallSentence.slice(0, 60).toLowerCase();
    if (snippet.length >= 20 && normalizedHtml.includes(snippet)) {
      throw new Error(`SECURITY GATE FAILED: Unreleased activeRecall prompt leaked into ${label}: "${snippet}"`);
    }
  }

  for (const marker of FORBIDDEN_INTERNAL_MARKERS) {
    if (html.includes(marker)) {
      throw new Error(`SECURITY GATE FAILED: Internal verification metadata leaked into ${label}: "${marker}"`);
    }
  }
}

/**
 * Renders the watermarked Essential 100 Release Candidate HTML and runs fail-closed
 * assertions ensuring zero reserved transfer contexts, zero recall prompts, and
 * zero internal verification strings leak into the document.
 */
export function renderEssential100ReleaseCandidateHtml(
  rootDir: string,
  options?: { generatedDate?: string },
): ReleaseCandidateBundle & { html: string } {
  const bundle = loadEssential100ReleaseCandidate(rootDir);

  const html = renderVocabularyGuideHtml({
    manifest: bundle.manifest,
    entries: bundle.entries,
    previewWatermark: RELEASE_CANDIDATE_WATERMARK,
    generatedDate: options?.generatedDate,
    cover: {
      editionLabel: "ESSENTIAL SERIES / 01 · RC-1",
      runningHeaderRight: "ESSENTIAL 100  /  İÇ YAYIN ADAYI (RC-1)",
    },
  });

  assertNoContentOrMetadataLeaks(html, bundle, "RC HTML");
  return { ...bundle, html };
}

export type PublicReleaseBundle = ReleaseCandidateBundle & {
  approvedCount: number;
};

/**
 * Loads the authorized public Essential 100 v1.0 release bundle.
 * Fail-closed gate: every single one of the 100 frozen packs MUST match an active
 * `WORDLAB_PUBLIC_APPROVALS` tuple (`senseId`, `contentVersion`, `contentHash`).
 */
export function loadEssential100PublicRelease(rootDir: string): PublicReleaseBundle {
  const rc = loadEssential100ReleaseCandidate(rootDir);

  if (WORDLAB_PUBLIC_APPROVALS.length < 100) {
    throw new Error(
      `FAIL-CLOSED: WORDLAB_PUBLIC_APPROVALS has ${WORDLAB_PUBLIC_APPROVALS.length} entries; 100 required for public v1.0 release.`,
    );
  }

  const unapproved: string[] = [];
  for (const entry of rc.entries) {
    const ok = isPubliclyApprovedPack({
      senseId: entry.senseId,
      contentVersion: rc.verifiedVersions[entry.senseId],
      contentHash: rc.verifiedHashes[entry.senseId],
    });
    if (!ok) unapproved.push(entry.senseId);
  }

  if (unapproved.length > 0) {
    throw new Error(
      `FAIL-CLOSED: ${unapproved.length} pack(s) are not bound in WORDLAB_PUBLIC_APPROVALS: ${unapproved.slice(0, 5).join(", ")}`,
    );
  }

  const manifest = collectionManifestSchema.parse({
    ...rc.manifest,
    version: "1.0.0",
    editorialStatus: "approved",
    campaign: {
      channel: "pdf_referral",
      campaign: "essential-100",
      content: "essential_100_v1_0",
    },
  });

  return {
    ...rc,
    manifest,
    approvedCount: rc.entries.length,
  };
}

/**
 * Renders the final public Essential 100 v1.0 HTML with zero RC watermarks or
 * unpublished labels, preserving all approved content, typography, translations,
 * QR codes, attribution, and editorial design.
 */
export function renderEssential100PublicReleaseHtml(
  rootDir: string,
  options?: { generatedDate?: string },
): PublicReleaseBundle & { html: string } {
  const bundle = loadEssential100PublicRelease(rootDir);

  const html = renderVocabularyGuideHtml({
    manifest: bundle.manifest,
    entries: bundle.entries,
    generatedDate: options?.generatedDate,
  });

  assertNoContentOrMetadataLeaks(html, bundle, "Public v1.0 HTML");

  for (const marker of FORBIDDEN_PUBLIC_WATERMARK_MARKERS) {
    if (html.includes(marker)) {
      throw new Error(`SECURITY GATE FAILED: Internal RC/watermark marker leaked into Public v1.0 HTML: "${marker}"`);
    }
  }

  return { ...bundle, html };
}
