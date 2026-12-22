import { z } from "zod";
import { WORDLAB_SCHEMA_VERSION } from "./config";

export const wordLabPosSchema = z.enum(["verb", "noun", "adjective", "adverb", "mwe"]);
export const wordLabPolaritySchema = z.enum(["positive", "negative", "neutral", "contextual"]);

export const resonanceSignalTypeSchema = z.enum([
  "discourse_relation",
  "semantic_polarity",
  "collocation",
  "semantic_role",
  "syntactic_constraint",
  "selectional_constraint",
  "contextual_meaning_evidence",
]);
export type ResonanceSignalType = z.infer<typeof resonanceSignalTypeSchema>;

export const resonanceSignalSchema = z.object({
  id: z.string().min(1),
  type: resonanceSignalTypeSchema,
  /** Exact substring in the canonical sentence. */
  spanText: z.string().min(1),
  /** Optional 0-based occurrence index when spanText appears more than once in the sentence. */
  occurrence: z.number().int().min(0).nullish(),
  /** Short pedagogical role label (e.g., "Zıtlık bağlacı", "Olumsuz sonuç ipucu"). */
  role: z.string().min(2).max(80),
  /** Concise Turkish explanation shown during progressive X-Ray / feedback. */
  explanationTr: z.string().min(6).max(240),
  /** Which progressive hint level reveals this signal (1, 2, or 3). */
  hintLevel: z.number().int().min(1).max(3),
});
export type ResonanceSignal = z.infer<typeof resonanceSignalSchema>;

export const progressiveHintSchema = z.object({
  level: z.number().int().min(1).max(3),
  /** Concise Turkish guidance. Level 1 must never reveal target lemma, Turkish translation, or direct synonym. */
  textTr: z.string().min(8).max(260),
  /** Optional signal IDs highlighted when this hint level is revealed. */
  signalIds: z.array(z.string().min(1)).default([]),
  /** Optional option ID eliminated at level 3 (never the correct option). */
  eliminatedOptionId: z.string().min(1).nullish(),
});
export type ProgressiveHint = z.infer<typeof progressiveHintSchema>;

export const exerciseOptionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1).max(160),
  /** Concise Turkish explanation of why this distractor does not fit (empty or brief note for correct option). */
  distractorNoteTr: z.string().min(4).max(220),
});
export type ExerciseOption = z.infer<typeof exerciseOptionSchema>;

export const contextExerciseKindSchema = z.enum(["context_hunt", "word_detective", "transfer"]);
export type ContextExerciseKind = z.infer<typeof contextExerciseKindSchema>;

export const contextExerciseSchema = z.object({
  exerciseId: z.string().min(1),
  kind: contextExerciseKindSchema,
  domain: z.string().min(2).max(60),
  /**
   * Canonical sentence shown to the learner.
   * For `context_hunt` and `transfer`, must contain exactly one blank marker `_____`.
   * For `word_detective`, contains the target word/expression in context (no `_____`) and `highlightedSpan` matches it.
   */
  sentence: z.string().min(30).max(520),
  /** Exact surface form of the target word/expression as it appears in the completed sentence (or highlighted in word_detective). */
  targetSurfaceForm: z.string().min(1).max(80),
  /** For `word_detective`: exact span highlighted in `sentence`. */
  highlightedSpan: z.string().min(1).max(80).nullish(),
  /** Stable 5 options for context_hunt, word_detective, and transfer. */
  options: z.array(exerciseOptionSchema).length(5),
  correctOptionId: z.string().min(1),
  signals: z.array(resonanceSignalSchema).min(1).max(6),
  hints: z.array(progressiveHintSchema).length(3),
  /** Concise Turkish explanation of why the correct answer fits the context. */
  fitExplanationTr: z.string().min(15).max(340),
});
export type ContextExercise = z.infer<typeof contextExerciseSchema>;

export const activeRecallSpecSchema = z.object({
  exerciseId: z.string().min(1),
  /** Academic sentence with a single `_____` blank. */
  promptSentence: z.string().min(25).max(460),
  /** Brief Turkish meaning cue (does not give away the English lemma). */
  meaningCueTr: z.string().min(4).max(180),
  /** Explicit accepted typed variants (exact base/inflected forms). */
  acceptedVariants: z.array(z.string().min(1).max(80)).min(1).max(8),
  /** Optional first-letter + length hint shown only if the student requests a hint. */
  letterHint: z.string().min(2).max(40),
  signals: z.array(resonanceSignalSchema).min(1).max(4),
  explanationTr: z.string().min(12).max(300),
});
export type ActiveRecallSpec = z.infer<typeof activeRecallSpecSchema>;

export const microReinforcementKindSchema = z.enum(["collocation", "meaning_distinction", "semantic_relation"]);

export const microReinforcementSchema = z.object({
  exerciseId: z.string().min(1),
  kind: microReinforcementKindSchema,
  promptTr: z.string().min(10).max(240),
  options: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1).max(140),
      }),
    )
    .min(2)
    .max(3),
  correctOptionId: z.string().min(1),
  feedbackTr: z.string().min(10).max(240),
});
export type MicroReinforcement = z.infer<typeof microReinforcementSchema>;

export const semanticRelationSchema = z.object({
  relation: z.enum(["near_synonym", "antonym", "contrast", "hypernym", "nuance_pair"]),
  term: z.string().min(1).max(80),
  nuanceTr: z.string().min(6).max(200),
});
export type SemanticRelation = z.infer<typeof semanticRelationSchema>;

export const collocationSchema = z.object({
  phrase: z.string().min(3).max(90),
  meaningTr: z.string().min(3).max(160),
  exampleEn: z.string().min(15).max(220),
});
export type Collocation = z.infer<typeof collocationSchema>;

export const wordPackProvenanceSchema = z.object({
  sourceIds: z.array(z.number().int().positive()).default([]),
  sourcePages: z.array(z.number().int().positive()).default([]),
  osymEvidenceHits: z.number().int().min(0).default(0),
  wordnetAttribution: z.string().nullish(),
  generatorModel: z.string().min(1),
  judgeModel: z.string().nullish(),
  promptVersion: z.string().min(1),
  runId: z.string().min(1),
  generatedAt: z.string().min(1),
});

export const wordPackSchema = z.object({
  schemaVersion: z.literal(WORDLAB_SCHEMA_VERSION),
  contentVersion: z.string().min(1),
  senseId: z.string().min(3).max(100),
  lemma: z.string().min(2).max(80),
  pos: wordLabPosSchema,
  senseKey: z.string().min(2).max(80),
  definitionEn: z.string().min(12).max(260),
  definitionTr: z.string().min(3).max(200),
  polarity: wordLabPolaritySchema,
  collocations: z.array(collocationSchema).min(3).max(5),
  semanticRelations: z.array(semanticRelationSchema).min(2).max(6),
  /** Exactly 4 independent contexts: 2 context_hunt, 1 word_detective, 1 transfer. */
  contexts: z.array(contextExerciseSchema).length(4),
  activeRecall: activeRecallSpecSchema,
  /** Exactly 2 short micro-reinforcement checks. */
  microReinforcements: z.array(microReinforcementSchema).length(2),
  provenance: wordPackProvenanceSchema,
});
export type WordPack = z.infer<typeof wordPackSchema>;

/** Deterministic typed-answer normalization for Active Recall (no LLM grading, no permissive fuzzy matching). */
export function normalizeRecallAnswer(input: string): string {
  return input
    .normalize("NFC")
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[.,!?;:"()]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function gradeActiveRecall(submitted: string, acceptedVariants: string[]): boolean {
  const norm = normalizeRecallAnswer(submitted);
  if (!norm) return false;
  return acceptedVariants.some((variant) => normalizeRecallAnswer(variant) === norm);
}
