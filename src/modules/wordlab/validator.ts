import { resolveSignalSpans } from "./resonance";
import { normalizeRecallAnswer, wordPackSchema, type ContextExercise, type WordPack } from "./schema";

export type ValidationIssue = {
  code: string;
  path: string;
  message: string;
  severity: "error" | "warning";
};

export type ValidationResult = {
  ok: boolean;
  issues: ValidationIssue[];
  /** True when deterministic errors look repairable in a single targeted writer repair pass. */
  repairable: boolean;
};

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for", "of", "with", "by",
  "from", "as", "is", "are", "was", "were", "be", "been", "being", "that", "this", "these",
  "those", "it", "its", "their", "they", "which", "who", "whom", "has", "have", "had", "not",
  "can", "could", "may", "might", "will", "would", "should", "must", "into", "over", "under",
]);

function contentTokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length >= 3 && !STOPWORDS.has(t)),
  );
}

/** Jaccard token similarity on content words to detect duplicate or near-duplicate contexts. */
export function contextSimilarity(a: string, b: string): number {
  const setA = contentTokens(a);
  const setB = contentTokens(b);
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const tok of setA) {
    if (setB.has(tok)) intersection += 1;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsWholeTerm(haystack: string, needle: string): boolean {
  const clean = needle.trim().toLowerCase();
  if (clean.length < 3) return false;
  const re = new RegExp(`(^|[^a-zçğıöşü])${escapeRegex(clean)}([^a-zçğıöşü]|$)`, "i");
  return re.test(haystack.toLowerCase());
}

function lettersOnly(text: string): string {
  return text.replace(/[^A-Za-z]/g, "");
}

function patternSpaced(word: string): string {
  const letters = lettersOnly(word);
  if (letters.length <= 1) return letters;
  return [letters[0], ...Array.from({ length: letters.length - 2 }, () => "_"), letters[letters.length - 1]].join(" ");
}

function patternCompact(word: string): string {
  const letters = lettersOnly(word);
  if (letters.length <= 1) return letters;
  return `${letters[0]}${"_".repeat(Math.max(0, letters.length - 2))}${letters[letters.length - 1]}`;
}

function hintFits(hint: string, letterCount: number): boolean {
  return hint.length <= 40 && letterHintSlotCount(hint) === letterCount && claimedLetterCount(hint) === letterCount;
}

/**
 * Compact first/last-letter hint. Spaces and hyphens split visual groups; only A–Z letters
 * count. Never truncates the parenthetical count — slot count always equals claimed letters.
 */
export function formatLetterHint(surface: string): string {
  const groups = surface.trim().split(/[\s-]+/).filter(Boolean);
  const letterCount = lettersOnly(surface).length;
  const wordCount = Math.max(1, groups.length);
  const suffix = wordCount > 1 ? `(${letterCount} harf / ${wordCount} kelime)` : `(${letterCount} harf)`;
  const shortSuffix = `(${letterCount} harf)`;
  const candidates = [
    `${groups.map(patternSpaced).join("  ")} ${suffix}`,
    `${groups.map(patternSpaced).join(" ")} ${suffix}`,
    `${groups.map(patternCompact).join(" ")} ${suffix}`,
    `${groups.map(patternCompact).join(" ")} ${shortSuffix}`,
    `${groups.map(patternCompact).join("")} ${shortSuffix}`,
    `${patternCompact(lettersOnly(surface))} ${shortSuffix}`,
  ];
  for (const candidate of candidates) {
    const normalized = candidate.replace(/\s+/g, " ").trim();
    if (hintFits(normalized, letterCount)) return normalized;
  }
  const core = patternCompact(lettersOnly(surface));
  return `${core} ${shortSuffix}`.trim();
}

export function letterHintSlotCount(hint: string): number {
  const pattern = hint.split("(")[0] ?? hint;
  return (pattern.match(/[A-Za-z_]/g) ?? []).length;
}

export function claimedLetterCount(hint: string): number | null {
  const match = hint.match(/\((\d+)\s*harf/i);
  return match ? Number.parseInt(match[1], 10) : null;
}

function variantLetterCount(variant: string): number {
  return lettersOnly(variant).length;
}

/** True when `option` is a morphological variant of `lemma` (same family, not an unrelated word). */
export function isMorphologicalVariant(option: string, lemma: string): boolean {
  const optTokens = option.toLowerCase().replace(/[^a-z\s]/g, " ").trim().split(/\s+/).filter(Boolean);
  const lemTokens = lemma.toLowerCase().replace(/[^a-z\s]/g, " ").trim().split(/\s+/).filter(Boolean);
  if (optTokens.length === 0 || lemTokens.length === 0) return false;
  if (optTokens.join(" ") === lemTokens.join(" ")) return true;

  const inflectionRemainder = /^(s|es|ed|d|ing|tion|ation|ion|ment|ness|ly|er|est)$/;
  const isInflection = (a: string, b: string): boolean => {
    if (a === b) return true;
    const [short, long] = a.length <= b.length ? [a, b] : [b, a];
    if (short.length < 4) return false;
    if (long.startsWith(short) && inflectionRemainder.test(long.slice(short.length))) return true;
    if (short.endsWith("e") && long === `${short.slice(0, -1)}ing`) return true;
    if (short.endsWith("e") && long === `${short.slice(0, -1)}ed`) return true;
    if (short.endsWith("e") && long === `${short.slice(0, -1)}ion`) return true;
    if (short.endsWith("y") && long === `${short.slice(0, -1)}ies`) return true;
    let i = 0;
    const n = Math.min(short.length, long.length);
    while (i < n && short[i] === long[i]) i += 1;
    if (i >= Math.min(5, short.length - 1) && i >= short.length - 2) {
      return inflectionRemainder.test(long.slice(i)) || long.slice(i) === "" || long.slice(i) === "e";
    }
    return false;
  };

  if (lemTokens.length === 1) {
    return optTokens.length === 1 && isInflection(optTokens[0], lemTokens[0]);
  }
  const particle = lemTokens[lemTokens.length - 1];
  if (optTokens[optTokens.length - 1] !== particle) return false;
  return isInflection(optTokens[0], lemTokens[0]);
}

export function recallRequiresBaseForm(prompt: string): boolean {
  return /\bto _____\b/i.test(prompt) || /\b(?:will|would|can|could|may|might|must|should|shall) _____\b/i.test(prompt);
}

function optionTextKey(texts: string[]): string {
  return [...texts.map((t) => t.trim().toLowerCase())].sort().join("|");
}

/**
 * Deterministic structural, span, leakage, and diversity validation for a WordPack.
 * Note: Deterministic checks do NOT claim to prove semantic uniqueness; that is checked
 * by the independent blind solver + content audit stages.
 */
export function validateWordPack(input: unknown): ValidationResult {
  const issues: ValidationIssue[] = [];
  const parsed = wordPackSchema.safeParse(input);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      issues.push({
        code: "schema_invalid",
        path: issue.path.join(".") || "root",
        message: issue.message,
        severity: "error",
      });
    }
    return { ok: false, issues, repairable: true };
  }

  const pack: WordPack = parsed.data;

  // 1. Unique exercise IDs across contexts, recall, and micro-reinforcements
  const exerciseIds = new Set<string>();
  const registerExerciseId = (id: string, loc: string) => {
    if (exerciseIds.has(id)) {
      issues.push({ code: "duplicate_exercise_id", path: loc, message: `Duplicate exerciseId: ${id}`, severity: "error" });
    }
    exerciseIds.add(id);
  };

  // 2. Context composition: 2 context_hunt, 1 word_detective, 1 transfer
  const kindCounts = { context_hunt: 0, word_detective: 0, transfer: 0 };
  for (const ctx of pack.contexts) kindCounts[ctx.kind] += 1;
  if (kindCounts.context_hunt !== 2 || kindCounts.word_detective !== 1 || kindCounts.transfer !== 1) {
    issues.push({
      code: "invalid_context_composition",
      path: "contexts",
      message: `Expected 2 context_hunt, 1 word_detective, 1 transfer; got ${JSON.stringify(kindCounts)}`,
      severity: "error",
    });
  }

  // Extract Turkish gloss fragments & direct synonyms to guard level-1 hint leakage
  const trFragments = pack.definitionTr
    .split(/[,;/()]/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length >= 4);
  const directSynonyms = pack.semanticRelations
    .filter((r) => r.relation === "near_synonym")
    .map((r) => r.term.trim().toLowerCase())
    .filter((s) => s.length >= 4);

  // 3. Validate each context exercise
  pack.contexts.forEach((ctx: ContextExercise, idx: number) => {
    const base = `contexts[${idx}]`;
    registerExerciseId(ctx.exerciseId, `${base}.exerciseId`);

    // Blank vs highlightedSpan integrity
    const blankMatches = ctx.sentence.match(/_____/g) ?? [];
    if (ctx.kind === "context_hunt" || ctx.kind === "transfer") {
      if (blankMatches.length !== 1) {
        issues.push({
          code: "blank_integrity",
          path: `${base}.sentence`,
          message: `Expected exactly 1 blank (_____) for ${ctx.kind}, found ${blankMatches.length}`,
          severity: "error",
        });
      }
      // Target lemma must not leak in the stem before answering
      if (containsWholeTerm(ctx.sentence, pack.lemma) || containsWholeTerm(ctx.sentence, ctx.targetSurfaceForm)) {
        issues.push({
          code: "target_leak_in_stem",
          path: `${base}.sentence`,
          message: `Target lemma/surface form appears in ${ctx.kind} stem`,
          severity: "error",
        });
      }
    } else if (ctx.kind === "word_detective") {
      if (blankMatches.length > 0) {
        issues.push({
          code: "unexpected_blank",
          path: `${base}.sentence`,
          message: "word_detective sentence must not contain _____ blank",
          severity: "error",
        });
      }
      const highlight = ctx.highlightedSpan ?? ctx.targetSurfaceForm;
      if (!ctx.sentence.toLowerCase().includes(highlight.toLowerCase())) {
        issues.push({
          code: "highlighted_span_missing",
          path: `${base}.highlightedSpan`,
          message: `Highlighted span "${highlight}" not found in word_detective sentence`,
          severity: "error",
        });
      }
    }

    // Options: unique IDs, unique normalized texts, correctOptionId exists
    const optIds = new Set<string>();
    const optTexts = new Set<string>();
    for (const opt of ctx.options) {
      if (optIds.has(opt.id)) {
        issues.push({ code: "duplicate_option_id", path: `${base}.options`, message: `Duplicate option ID: ${opt.id}`, severity: "error" });
      }
      optIds.add(opt.id);
      const normOpt = opt.text.trim().toLowerCase();
      if (optTexts.has(normOpt)) {
        issues.push({ code: "duplicate_option_text", path: `${base}.options`, message: `Duplicate option text: "${opt.text}"`, severity: "error" });
      }
      optTexts.add(normOpt);
    }
    const correctOption = ctx.options.find((o) => o.id === ctx.correctOptionId);
    if (!correctOption) {
      issues.push({
        code: "missing_correct_option",
        path: `${base}.correctOptionId`,
        message: `correctOptionId "${ctx.correctOptionId}" not found in options`,
        severity: "error",
      });
    } else if (ctx.kind === "context_hunt" || ctx.kind === "transfer") {
      // Correct answer insertion check: correct option must match targetSurfaceForm or lemma
      const normCorrect = normalizeRecallAnswer(correctOption.text);
      const normSurface = normalizeRecallAnswer(ctx.targetSurfaceForm);
      const normLemma = normalizeRecallAnswer(pack.lemma);
      if (normCorrect !== normSurface && normCorrect !== normLemma) {
        issues.push({
          code: "correct_answer_mismatch",
          path: `${base}.correctOptionId`,
          message: `Correct option "${correctOption.text}" does not match targetSurfaceForm "${ctx.targetSurfaceForm}" or lemma "${pack.lemma}"`,
          severity: "error",
        });
      }
      for (const opt of ctx.options) {
        if (opt.id === ctx.correctOptionId) continue;
        if (isMorphologicalVariant(opt.text, pack.lemma) || isMorphologicalVariant(opt.text, ctx.targetSurfaceForm)) {
          const matchedForm = isMorphologicalVariant(opt.text, pack.lemma) ? pack.lemma : ctx.targetSurfaceForm;
          issues.push({
            code: "inflection_distractor",
            path: `${base}.options`,
            message: `Distractor "${opt.text}" is a morphological variant of "${matchedForm}" (lemma "${pack.lemma}")`,
            severity: "error",
          });
        }
      }
    }

    // Span resolution for Semantic Resonance signals
    const signalIds = new Set<string>();
    for (const sig of ctx.signals) {
      if (signalIds.has(sig.id)) {
        issues.push({ code: "duplicate_signal_id", path: `${base}.signals`, message: `Duplicate signal id: ${sig.id}`, severity: "error" });
      }
      signalIds.add(sig.id);
    }
    const spanRes = resolveSignalSpans(ctx.sentence, ctx.signals);
    for (const spanIssue of spanRes.issues) {
      issues.push({
        code: `signal_span_${spanIssue.reason}`,
        path: `${base}.signals.${spanIssue.signalId}`,
        message: `Signal "${spanIssue.spanText}" failed span resolution (${spanIssue.reason}, matches=${spanIssue.matchCount})`,
        severity: "error",
      });
    }

    // Progressive hints validation: levels 1, 2, 3 in order + Level-1 leakage guard
    const levels = ctx.hints.map((h) => h.level);
    if (levels[0] !== 1 || levels[1] !== 2 || levels[2] !== 3) {
      issues.push({ code: "hint_levels_order", path: `${base}.hints`, message: "Hints must be ordered levels [1, 2, 3]", severity: "error" });
    }
    for (const hint of ctx.hints) {
      for (const sid of hint.signalIds) {
        if (!signalIds.has(sid)) {
          issues.push({
            code: "hint_unknown_signal_ref",
            path: `${base}.hints.level${hint.level}`,
            message: `Hint references unknown signalId "${sid}"`,
            severity: "error",
          });
        }
      }
      if (hint.eliminatedOptionId) {
        if (hint.eliminatedOptionId === ctx.correctOptionId) {
          issues.push({
            code: "hint_eliminates_correct_option",
            path: `${base}.hints.level${hint.level}`,
            message: "Hint eliminatedOptionId cannot be the correctOptionId",
            severity: "error",
          });
        } else if (!optIds.has(hint.eliminatedOptionId)) {
          issues.push({
            code: "hint_unknown_eliminated_option",
            path: `${base}.hints.level${hint.level}`,
            message: `Hint eliminatedOptionId "${hint.eliminatedOptionId}" not found in options`,
            severity: "error",
          });
        }
      }
    }

    const level1 = ctx.hints[0];
    if (level1) {
      if (containsWholeTerm(level1.textTr, pack.lemma) || containsWholeTerm(level1.textTr, ctx.targetSurfaceForm)) {
        issues.push({
          code: "hint1_leaks_target",
          path: `${base}.hints[0]`,
          message: "Level-1 hint must not reveal the target word",
          severity: "error",
        });
      }
      for (const trFrag of trFragments) {
        if (containsWholeTerm(level1.textTr, trFrag)) {
          issues.push({
            code: "hint1_leaks_translation",
            path: `${base}.hints[0]`,
            message: `Level-1 hint leaks Turkish translation fragment "${trFrag}"`,
            severity: "error",
          });
        }
      }
      for (const syn of directSynonyms) {
        if (containsWholeTerm(level1.textTr, syn)) {
          issues.push({
            code: "hint1_leaks_synonym",
            path: `${base}.hints[0]`,
            message: `Level-1 hint leaks direct synonym "${syn}"`,
            severity: "error",
          });
        }
      }
    }
  });

  // 4. Duplicate & near-duplicate contexts check (including transfer vs earlier contexts)
  for (let i = 0; i < pack.contexts.length; i++) {
    for (let j = i + 1; j < pack.contexts.length; j++) {
      const sim = contextSimilarity(pack.contexts[i].sentence, pack.contexts[j].sentence);
      if (sim >= 0.55) {
        issues.push({
          code: "near_duplicate_context",
          path: `contexts[${i}]-contexts[${j}]`,
          message: `Contexts ${i} and ${j} are too similar (Jaccard=${sim.toFixed(2)} >= 0.55)`,
          severity: "error",
        });
      }
    }
  }

  const huntDomains = pack.contexts
    .filter((c) => c.kind === "context_hunt")
    .map((c) => c.domain.trim().toLowerCase());
  pack.contexts.forEach((ctx, idx) => {
    if (ctx.kind !== "transfer") return;
    if (huntDomains.includes(ctx.domain.trim().toLowerCase())) {
      issues.push({
        code: "transfer_domain_overlaps_hunt",
        path: `contexts[${idx}].domain`,
        message: `Transfer domain "${ctx.domain}" reuses a context_hunt label; independence is judged by situation, not the label`,
        severity: "warning",
      });
    }
  });

  const clozeKeys = pack.contexts
    .map((ctx, idx) => ({ idx, ctx }))
    .filter(({ ctx }) => ctx.kind === "context_hunt" || ctx.kind === "transfer");
  for (let i = 0; i < clozeKeys.length; i++) {
    for (let j = i + 1; j < clozeKeys.length; j++) {
      const a = optionTextKey(clozeKeys[i].ctx.options.map((o) => o.text));
      const b = optionTextKey(clozeKeys[j].ctx.options.map((o) => o.text));
      if (a && a === b) {
        issues.push({
          code: "identical_distractor_set",
          path: `contexts[${clozeKeys[i].idx}]-contexts[${clozeKeys[j].idx}]`,
          message: `Cloze items ${clozeKeys[i].ctx.exerciseId} and ${clozeKeys[j].ctx.exerciseId} share an identical option set`,
          severity: "error",
        });
      }
    }
  }

  // 5. Active Recall validation
  registerExerciseId(pack.activeRecall.exerciseId, "activeRecall.exerciseId");
  const recallBlanks = pack.activeRecall.promptSentence.match(/_____/g) ?? [];
  if (recallBlanks.length !== 1) {
    issues.push({
      code: "recall_blank_integrity",
      path: "activeRecall.promptSentence",
      message: `Active recall prompt must contain exactly 1 _____ blank, found ${recallBlanks.length}`,
      severity: "error",
    });
  }
  if (containsWholeTerm(pack.activeRecall.promptSentence, pack.lemma)) {
    issues.push({
      code: "recall_leaks_target",
      path: "activeRecall.promptSentence",
      message: "Active recall prompt must not contain the target lemma",
      severity: "error",
    });
  }
  const recallSpans = resolveSignalSpans(pack.activeRecall.promptSentence, pack.activeRecall.signals);
  for (const spanIssue of recallSpans.issues) {
    issues.push({
      code: `recall_signal_${spanIssue.reason}`,
      path: `activeRecall.signals.${spanIssue.signalId}`,
      message: `Active recall signal "${spanIssue.spanText}" failed span resolution (${spanIssue.reason})`,
      severity: "error",
    });
  }

  const hint = pack.activeRecall.letterHint;
  const slotCount = letterHintSlotCount(hint);
  const claimed = claimedLetterCount(hint);
  const variantCounts = pack.activeRecall.acceptedVariants.map(variantLetterCount);
  if (claimed !== null && !variantCounts.includes(claimed)) {
    issues.push({
      code: "letter_hint_count_mismatch",
      path: "activeRecall.letterHint",
      message: `letterHint claims ${claimed} letters but acceptedVariants lengths are ${variantCounts.join(",")}`,
      severity: "error",
    });
  }
  if (!variantCounts.includes(slotCount)) {
    issues.push({
      code: "letter_hint_slot_mismatch",
      path: "activeRecall.letterHint",
      message: `letterHint has ${slotCount} letter/underscore slots but acceptedVariants lengths are ${variantCounts.join(",")}`,
      severity: "error",
    });
  }
  if (claimed !== null && claimed !== slotCount) {
    issues.push({
      code: "letter_hint_count_mismatch",
      path: "activeRecall.letterHint",
      message: `letterHint claims ${claimed} letters but the pattern has ${slotCount} slots`,
      severity: "error",
    });
  }

  const uniqueVariants = new Set(pack.activeRecall.acceptedVariants.map((v) => normalizeRecallAnswer(v)));
  if (uniqueVariants.size !== pack.activeRecall.acceptedVariants.length) {
    issues.push({
      code: "recall_duplicate_variant",
      path: "activeRecall.acceptedVariants",
      message: "acceptedVariants must be unique",
      severity: "error",
    });
  }
  if (recallRequiresBaseForm(pack.activeRecall.promptSentence)) {
    const lemmaNorm = normalizeRecallAnswer(pack.lemma);
    for (const variant of pack.activeRecall.acceptedVariants) {
      if (normalizeRecallAnswer(variant) !== lemmaNorm) {
        issues.push({
          code: "recall_variant_frame_mismatch",
          path: "activeRecall.acceptedVariants",
          message: `Prompt requires the base lemma after to/modal, but accepted "${variant}"`,
          severity: "error",
        });
      }
    }
  }

  // 6. Micro-reinforcements validation
  pack.microReinforcements.forEach((micro, idx) => {
    const base = `microReinforcements[${idx}]`;
    registerExerciseId(micro.exerciseId, `${base}.exerciseId`);
    const ids = new Set<string>();
    const texts = new Set<string>();
    for (const o of micro.options) {
      if (ids.has(o.id)) issues.push({ code: "micro_duplicate_option_id", path: base, message: `Duplicate option id ${o.id}`, severity: "error" });
      ids.add(o.id);
      const t = o.text.trim().toLowerCase();
      if (texts.has(t)) issues.push({ code: "micro_duplicate_option_text", path: base, message: `Duplicate option text ${o.text}`, severity: "error" });
      texts.add(t);
    }
    if (!ids.has(micro.correctOptionId)) {
      issues.push({ code: "micro_missing_correct", path: `${base}.correctOptionId`, message: `Unknown correctOptionId ${micro.correctOptionId}`, severity: "error" });
    }
  });

  const errors = issues.filter((i) => i.severity === "error");
  return {
    ok: errors.length === 0,
    issues,
    repairable: errors.length > 0 && errors.length <= 6,
  };
}
