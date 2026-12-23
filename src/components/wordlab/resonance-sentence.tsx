"use client";

import { buildSentenceSegments, SIGNAL_LABELS_TR, type ResolvedSignalSpan } from "@/modules/wordlab/resonance";
import type { ResonanceSignalType } from "@/modules/wordlab/schema";

const SIGNAL_STYLE: Record<ResonanceSignalType, string> = {
  discourse_relation:
    "rounded-md bg-amber-500/20 px-1.5 py-0.5 font-semibold text-amber-950 ring-1 ring-amber-500/45 [.dark_&]:text-amber-200",
  semantic_polarity:
    "rounded-md bg-rose-500/20 px-1.5 py-0.5 font-semibold text-rose-950 ring-1 ring-rose-500/45 [.dark_&]:text-rose-200",
  collocation:
    "rounded-md bg-teal/20 px-1.5 py-0.5 font-semibold text-teal ring-1 ring-teal/45",
  semantic_role:
    "rounded-md bg-pine/20 px-1.5 py-0.5 font-semibold text-pine ring-1 ring-pine/45",
  syntactic_constraint:
    "rounded-md bg-sky-500/20 px-1.5 py-0.5 font-semibold text-sky-950 ring-1 ring-sky-500/45 [.dark_&]:text-sky-200",
  selectional_constraint:
    "rounded-md bg-indigo-500/20 px-1.5 py-0.5 font-semibold text-indigo-950 ring-1 ring-indigo-500/45 [.dark_&]:text-indigo-200",
  contextual_meaning_evidence:
    "rounded-md bg-emerald-500/20 px-1.5 py-0.5 font-semibold text-emerald-950 ring-1 ring-emerald-500/45 [.dark_&]:text-emerald-200",
};

type Props = {
  sentence: string;
  signals: ResolvedSignalSpan[];
  visibleHintLevel: 0 | 1 | 2 | 3;
  revealAll?: boolean;
  highlightedSpan?: string;
  filledAnswer?: string;
  scanActive?: boolean;
};

export function ResonanceSentence({
  sentence,
  signals,
  visibleHintLevel,
  revealAll = false,
  highlightedSpan,
  filledAnswer,
  scanActive = false,
}: Props) {
  const segments = buildSentenceSegments(sentence, signals, {
    visibleHintLevel,
    revealAll,
    highlightedSpan,
  });

  const activeSignals = signals.filter((s) => revealAll || s.hintLevel <= visibleHintLevel);

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-paper/70 px-4 py-4 sm:px-5 sm:py-5">
        {scanActive && activeSignals.length > 0 ? (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 w-full"
            preserveAspectRatio="none"
            viewBox="0 0 100 2"
          >
            <line
              x1="0"
              y1="1"
              x2="100"
              y2="1"
              stroke="var(--pine)"
              strokeWidth="2"
              className="reading-laser"
            />
          </svg>
        ) : null}

        <p className="font-serif text-lg leading-relaxed text-ink sm:text-xl">
          {segments.map((seg, idx) => {
            if (seg.isBlank) {
              return (
                <span
                  key={idx}
                  className={
                    filledAnswer
                      ? "mx-1 inline-block rounded-lg border border-pine bg-pine/15 px-2.5 py-0.5 font-sans text-base font-bold text-pine"
                      : "mx-1 inline-block min-w-[5.5rem] rounded-lg border-b-2 border-dashed border-pine bg-card px-2 py-0.5 text-center font-sans text-sm font-medium text-muted"
                  }
                >
                  {filledAnswer ?? "________"}
                </span>
              );
            }
            if (seg.isHighlightedTarget) {
              return (
                <mark
                  key={idx}
                  className="rounded-md bg-acid px-1.5 py-0.5 font-sans text-[0.95em] font-bold text-[#101408] ring-2 ring-pine underline decoration-2 underline-offset-2"
                >
                  {seg.text}
                </mark>
              );
            }
            if (seg.signal) {
              return (
                <span
                  key={idx}
                  title={`${SIGNAL_LABELS_TR[seg.signal.type]}: ${seg.signal.explanationTr}`}
                  className={`${SIGNAL_STYLE[seg.signal.type]} transition-colors duration-300 motion-reduce:transition-none`}
                >
                  {seg.text}
                </span>
              );
            }
            return <span key={idx}>{seg.text}</span>;
          })}
        </p>
      </div>

      {activeSignals.length > 0 ? (
        <ul className="grid gap-2 sm:grid-cols-2" aria-label="Anlamsal rezonans sinyalleri">
          {activeSignals.map((sig) => (
            <li
              key={sig.id}
              className="rounded-xl border border-line bg-card px-3 py-2.5 text-xs leading-5"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  {SIGNAL_LABELS_TR[sig.type]}
                </span>
                <span className="font-semibold text-ink">“{sig.spanText}”</span>
              </div>
              <p className="mt-1 text-muted">
                {sig.role && !/^[a-z0-9_]+$/i.test(sig.role.trim()) ? (
                  <>
                    <strong className="font-medium text-ink">{sig.role}:</strong>{" "}
                  </>
                ) : null}
                {sig.explanationTr}
              </p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
