import { createHash } from "node:crypto";
import type { ContextExercise, WordPack } from "./schema";

function stable(value: unknown): string {
  return JSON.stringify(value);
}

function sha256(value: unknown): string {
  return createHash("sha256").update(stable(value)).digest("hex");
}

/** Pedagogical hash of one context exercise. Provenance and generatedAt are excluded. */
export function hashExercise(ctx: ContextExercise): string {
  return sha256({
    exerciseId: ctx.exerciseId,
    kind: ctx.kind,
    domain: ctx.domain,
    sentence: ctx.sentence,
    targetSurfaceForm: ctx.targetSurfaceForm,
    highlightedSpan: ctx.highlightedSpan ?? null,
    options: ctx.options.map((option) => ({
      id: option.id,
      text: option.text,
      distractorNoteTr: option.distractorNoteTr,
    })),
    correctOptionId: ctx.correctOptionId,
    signals: ctx.signals,
    hints: ctx.hints,
    fitExplanationTr: ctx.fitExplanationTr,
  });
}

/**
 * Pedagogical content hash of a WordPack.
 * Excludes provenance (including generatedAt) so evidence can bind to meaning, not timestamps.
 * contentVersion is part of the public-approval tuple, not this hash.
 */
export function hashWordPack(pack: WordPack): string {
  return sha256({
    senseId: pack.senseId,
    lemma: pack.lemma,
    pos: pack.pos,
    senseKey: pack.senseKey,
    definitionEn: pack.definitionEn,
    definitionTr: pack.definitionTr,
    polarity: pack.polarity,
    collocations: pack.collocations,
    semanticRelations: pack.semanticRelations,
    contexts: pack.contexts.map(hashExercise),
    activeRecall: pack.activeRecall,
    microReinforcements: pack.microReinforcements,
  });
}

export function exerciseHashMap(pack: WordPack): Record<string, string> {
  const out: Record<string, string> = {};
  for (const ctx of pack.contexts) out[ctx.exerciseId] = hashExercise(ctx);
  out[pack.activeRecall.exerciseId] = sha256(pack.activeRecall);
  for (const micro of pack.microReinforcements) out[micro.exerciseId] = sha256(micro);
  return out;
}

export function pedagogicalPackChanged(a: WordPack, b: WordPack): boolean {
  return hashWordPack(a) !== hashWordPack(b);
}
