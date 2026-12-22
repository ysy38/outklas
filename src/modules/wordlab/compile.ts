import { formatLetterHint, recallRequiresBaseForm } from "./validator";
import { normalizeRecallAnswer, type WordPack } from "./schema";

function lettersOnly(text: string): string {
  return text.replace(/[^A-Za-z]/g, "");
}

/** Surface used for the letter hint: prefer the lemma when it is an accepted variant. */
export function letterHintSource(pack: WordPack): string {
  const lemma = pack.lemma;
  const variants = pack.activeRecall.acceptedVariants;
  const lemmaNorm = normalizeRecallAnswer(lemma);
  const exact = variants.find((variant) => normalizeRecallAnswer(variant) === lemmaNorm);
  if (exact) return exact;
  if (recallRequiresBaseForm(pack.activeRecall.promptSentence)) return lemma;
  const lemmaLen = lettersOnly(lemma).length;
  if (variants.some((variant) => lettersOnly(variant).length === lemmaLen)) return lemma;
  return variants[0] ?? lemma;
}

/**
 * Deterministic compilation of non-linguistic metadata.
 * Does not rewrite sentences, options, definitions, or distractors.
 */
export function compileWordPack(pack: WordPack): WordPack {
  const compiled: WordPack = JSON.parse(JSON.stringify(pack)) as WordPack;
  const hunts = compiled.contexts.filter((ctx) => ctx.kind === "context_hunt");
  const detective = compiled.contexts.filter((ctx) => ctx.kind === "word_detective");
  const transfer = compiled.contexts.filter((ctx) => ctx.kind === "transfer");
  const ordered = [...hunts, ...detective, ...transfer];
  const idByKind = [`${compiled.senseId}-ch1`, `${compiled.senseId}-ch2`, `${compiled.senseId}-wd1`, `${compiled.senseId}-tr1`];
  ordered.forEach((ctx, idx) => {
    if (idByKind[idx]) ctx.exerciseId = idByKind[idx];
  });
  if (ordered.length === compiled.contexts.length) {
    compiled.contexts = ordered;
  }
  compiled.activeRecall.exerciseId = `${compiled.senseId}-ar1`;
  compiled.microReinforcements.forEach((micro, idx) => {
    micro.exerciseId = `${compiled.senseId}-m${idx + 1}`;
  });
  compiled.activeRecall.letterHint = formatLetterHint(letterHintSource(compiled));
  return compiled;
}
