"use client";

import { useState } from "react";
import { displayOptionLetter } from "@/modules/wordlab/option-shuffle";
import { masteryStateLabelTr } from "@/modules/wordlab/session";
import type { ClientFeedbackCard } from "@/server/wordlab";
import { WORDLAB_POS_TR } from "./labels";

const POLARITY_TR: Record<string, string> = {
  positive: "Olumlu yön",
  negative: "Olumsuz yön",
  neutral: "Nötr",
  contextual: "Bağlama bağlı",
};

type Props = {
  feedback: ClientFeedbackCard;
  /** Displayed (shuffled) options so Çeldirici/Seçenek Analizi letters match the buttons on screen. */
  displayedOptions?: { id: string; text: string }[];
  onMicroSubmit?: (microExerciseId: string, optionId: string) => Promise<{ correct: boolean; feedbackTr: string } | null>;
  onNext?: () => void;
  nextLabel?: string;
};

export function SemanticFeedbackCard({
  feedback,
  displayedOptions,
  onMicroSubmit,
  onNext,
  nextLabel = "Sonraki alıştırma →",
}: Props) {
  const [microPicked, setMicroPicked] = useState<string | null>(null);
  const [microResult, setMicroResult] = useState<{ correct: boolean; feedbackTr: string } | null>(null);
  const [microLoading, setMicroLoading] = useState(false);
  const [microError, setMicroError] = useState<string | null>(null);

  const statusText = feedback.correct
    ? feedback.hintsUsed > 0
      ? "İpuçlu Doğru"
      : "Doğru Çözüm"
    : "Yanlış — Tekrar Planlandı";

  const statusIcon = feedback.correct ? "✓" : "✕";

  const statusClasses = feedback.correct
    ? "border-teal/40 bg-teal/10 text-teal"
    : "border-clay/40 bg-clay/10 text-clay";

  async function handleMicro(optionId: string) {
    if (!feedback.microReinforcement || !onMicroSubmit || microPicked || microLoading) return;
    setMicroPicked(optionId);
    setMicroLoading(true);
    setMicroError(null);
    try {
      const res = await onMicroSubmit(feedback.microReinforcement.exerciseId, optionId);
      if (res) {
        setMicroResult(res);
      } else {
        setMicroPicked(null);
        setMicroError("Pekiştirme yanıtı kontrol edilemedi. Tekrar dene.");
      }
    } catch {
      setMicroPicked(null);
      setMicroError("Bağlantı hatası nedeniyle pekiştirme kaydedilemedi. Tekrar dene.");
    } finally {
      setMicroLoading(false);
    }
  }

  const orderedDistractorNotes = (() => {
    if (!displayedOptions || displayedOptions.length === 0) {
      return feedback.distractorNotes.map((item, idx) => ({
        ...item,
        displayLetter: displayOptionLetter(idx),
      }));
    }
    const positionById = new Map(displayedOptions.map((opt, idx) => [opt.id, idx]));
    return [...feedback.distractorNotes]
      .sort((a, b) => (positionById.get(a.optionId) ?? 99) - (positionById.get(b.optionId) ?? 99))
      .map((item, idx) => {
        const pos = positionById.get(item.optionId);
        return {
          ...item,
          displayLetter: displayOptionLetter(pos ?? idx),
        };
      });
  })();

  return (
    <section
      aria-live="polite"
      className="mt-5 rounded-3xl border border-line bg-card p-5 shadow-[0_18px_40px_-28px_rgb(var(--shadow)/0.25)] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${statusClasses}`}
          >
            <span aria-hidden="true">{statusIcon}</span>
            {statusText}
          </span>
          {feedback.masteryState ? (
            <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-medium text-muted">
              Durum: <strong className="text-ink">{masteryStateLabelTr(feedback.masteryState)}</strong>
            </span>
          ) : null}
          {feedback.intervalDays ? (
            <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs text-muted">
              Sonraki tekrar: ~{feedback.intervalDays} gün
            </span>
          ) : null}
        </div>
        <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-medium text-muted">
          {POLARITY_TR[feedback.polarity] ?? feedback.polarity}
        </span>
      </div>

      <div className="mt-4 border-b border-line pb-4">
        <div className="flex flex-wrap items-baseline gap-2">
          <h3 className="font-serif text-2xl text-ink">{feedback.lemma}</h3>
          <span className="text-xs uppercase tracking-[0.14em] text-gold">
            {WORDLAB_POS_TR[feedback.pos] ?? feedback.pos}
          </span>
        </div>
        <p className="mt-1.5 text-sm font-medium text-ink">{feedback.definitionTr}</p>
        <p className="mt-0.5 text-xs text-muted">{feedback.definitionEn}</p>
      </div>

      <div className="mt-4 space-y-3 text-sm leading-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">Neden bu anlam uyuyor?</p>
          <p className="mt-1 text-ink">{feedback.fitExplanationTr}</p>
        </div>

        {feedback.collocations.length > 0 ? (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">Doğal Eşdizimler</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {feedback.collocations.map((col) => (
                <span
                  key={col.phrase}
                  className="rounded-xl border border-line bg-paper px-2.5 py-1 text-xs text-ink"
                  title={col.exampleEn}
                >
                  <strong className="font-semibold">{col.phrase}</strong>
                  <span className="text-muted"> · {col.meaningTr}</span>
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {orderedDistractorNotes.length > 0 ? (
          <details className="rounded-2xl border border-line bg-paper/60 px-3.5 py-2.5">
            <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.12em] text-muted hover:text-ink">
              Seçenek Analizi ({orderedDistractorNotes.length} şık)
            </summary>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-5">
              {orderedDistractorNotes.map((item) => (
                <li key={item.optionId} className="flex gap-2">
                  <span className={`font-bold uppercase ${item.isCorrect ? "text-teal" : "text-muted"}`}>
                    {item.displayLetter})
                  </span>
                  <span>
                    <strong className="text-ink">{item.text}:</strong>{" "}
                    <span className="text-muted">{item.noteTr}</span>
                  </span>
                </li>
              ))}
            </ul>
          </details>
        ) : null}

        {feedback.microReinforcement && onMicroSubmit ? (
          <div className="rounded-2xl border border-pine/30 bg-paper p-3.5" aria-busy={microLoading}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">
              Hızlı Pekiştirme (isteğe bağlı · 1 dokunuş)
            </p>
            <p className="mt-1 text-sm font-medium text-ink">{feedback.microReinforcement.promptTr}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {feedback.microReinforcement.options.map((opt) => {
                const selected = microPicked === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(microPicked) || microLoading}
                    onClick={() => handleMicro(opt.id)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                      selected
                        ? "border-pine bg-pine text-pine-ink"
                        : "border-line bg-card text-ink hover:border-pine disabled:opacity-60"
                    }`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
            {microLoading ? (
              <p className="mt-2 text-xs text-muted">Kontrol ediliyor…</p>
            ) : null}
            {microError ? (
              <p role="alert" className="mt-2 text-xs font-medium text-clay">
                {microError}
              </p>
            ) : null}
            {microResult ? (
              <p className={`mt-2 text-xs font-medium ${microResult.correct ? "text-teal" : "text-clay"}`}>
                {microResult.correct ? "✓ Doğru: " : "✕ İpucu: "}
                {microResult.feedbackTr.replace(/^(Doğru|Yanlış)\s*[:.—-]\s*/i, "")}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {onNext ? (
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onNext}
            className="rounded-full bg-pine px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"
          >
            {nextLabel}
          </button>
        </div>
      ) : null}
    </section>
  );
}
