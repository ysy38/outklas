"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { displayOptionLetter } from "@/modules/wordlab/option-shuffle";
import type { ClientExercise, ClientFeedbackCard } from "@/server/wordlab";
import { ResonanceSentence } from "./resonance-sentence";
import { SemanticFeedbackCard } from "./feedback-card";
import { formatWordLabDomainTr } from "./labels";

const KIND_LABELS: Record<ClientExercise["kind"], { badge: string; instruction: string }> = {
  context_hunt: {
    badge: "Bağlam Avı",
    instruction: "Boşluğa anlam, eşdizim ve söylem akışı açısından en uygun kelimeyi seç.",
  },
  word_detective: {
    badge: "Kelime Dedektifi",
    instruction: "Vurgulanan kelimenin bu akademik bağlamdaki anlamını seç.",
  },
  transfer: {
    badge: "Yeni Bağlam Transferi",
    instruction: "Daha önce görmediğin bu yeni bağlamda doğru kelimeyi yerleştir.",
  },
  active_recall: {
    badge: "Aktif Hatırlama",
    instruction: "Boşluğa gelmesi gereken İngilizce kelimeyi yaz.",
  },
};

type SessionData = {
  sessionId: string;
  mode: "daily" | "revenge";
  day: string;
  status: "active" | "completed";
  completedCount: number;
  correctCount: number;
  independentCorrectCount: number;
  assistedCorrectCount: number;
  coverageLimitations: string[];
  exercises: ClientExercise[];
};

export function WordLabWorkoutPlayer({ initialSession }: { initialSession: SessionData }) {
  const [exercises, setExercises] = useState<ClientExercise[]>(initialSession.exercises);
  const firstPending = initialSession.exercises.findIndex((e) => !e.alreadyAnswered);
  const [currentIdx, setCurrentIdx] = useState(firstPending >= 0 ? firstPending : 0);
  const [finished, setFinished] = useState(
    initialSession.status === "completed" || initialSession.exercises.length === 0,
  );
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [recallInput, setRecallInput] = useState("");
  const [feedback, setFeedback] = useState<ClientFeedbackCard | null>(null);
  const [busyAction, setBusyAction] = useState<"hint" | "submit" | null>(null);
  const busy = busyAction !== null;
  const [error, setError] = useState<string | null>(null);
  const [summaryStats, setSummaryStats] = useState({
    completed: initialSession.completedCount,
    correct: initialSession.correctCount,
    independentCorrect: initialSession.independentCorrectCount,
    assistedCorrect: initialSession.assistedCorrectCount,
  });

  const exerciseStartRef = useRef<number>(Date.now());
  const current = exercises[currentIdx];

  useEffect(() => {
    exerciseStartRef.current = Date.now();
  }, [currentIdx]);

  const revealedHintLevel = (current?.revealedHints.length ?? 0) as 0 | 1 | 2 | 3;
  const eliminatedIds = new Set(
    (current?.revealedHints ?? [])
      .map((h) => h.eliminatedOptionId)
      .filter((id): id is string => Boolean(id)),
  );

  const requestHint = useCallback(async () => {
    if (!current || feedback || busy || revealedHintLevel >= current.maxHints) return;
    const nextLevel = (revealedHintLevel + 1) as 1 | 2 | 3;
    setBusyAction("hint");
    setError(null);
    try {
      const res = await fetch(`/api/wordlab/session/${initialSession.sessionId}/hint`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exerciseId: current.exerciseId, level: nextLevel }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "İpucu alınamadı. Lütfen tekrar dene.");
        return;
      }
      setExercises((prev) =>
        prev.map((ex, i) =>
          i === currentIdx
            ? { ...ex, revealedHints: data.revealedHints, revealedSignals: data.revealedSignals }
            : ex,
        ),
      );
    } catch {
      setError("Bağlantı hatası nedeniyle ipucu alınamadı. Lütfen tekrar dene.");
    } finally {
      setBusyAction(null);
    }
  }, [busy, current, currentIdx, feedback, initialSession.sessionId, revealedHintLevel]);

  const submitAnswer = useCallback(
    async (responseValue: string) => {
      if (!current || feedback || busy || !responseValue.trim()) return;
      setBusyAction("submit");
      setError(null);
      const durationMs = Date.now() - exerciseStartRef.current;
      const idempotencyKey = `${initialSession.sessionId}:${current.exerciseId}:primary`;
      try {
        const res = await fetch(`/api/wordlab/session/${initialSession.sessionId}/submit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            exerciseId: current.exerciseId,
            submittedResponse: responseValue.trim(),
            durationMs,
            idempotencyKey,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.feedback) {
          setSelectedOption(null);
          setError(data.error ?? "Cevap kaydedilemedi. Lütfen tekrar dene.");
          return;
        }
        const fb: ClientFeedbackCard = data.feedback;
        setFeedback(fb);
        if (!data.duplicate) {
          setSummaryStats((s) => ({
            completed: s.completed + 1,
            correct: s.correct + (fb.correct ? 1 : 0),
            independentCorrect: s.independentCorrect + (fb.countedIndependent ? 1 : 0),
            assistedCorrect: s.assistedCorrect + (fb.correct && !fb.countedIndependent ? 1 : 0),
          }));
        }
        setExercises((prev) =>
          prev.map((ex, i) => (i === currentIdx ? { ...ex, alreadyAnswered: true } : ex)),
        );
      } catch {
        setSelectedOption(null);
        setError("Bağlantı hatası nedeniyle cevap kaydedilemedi. Lütfen tekrar dene.");
      } finally {
        setBusyAction(null);
      }
    },
    [busy, current, currentIdx, feedback, initialSession.sessionId],
  );

  const handleMicroSubmit = useCallback(
    async (microExerciseId: string, optionId: string) => {
      const idempotencyKey = `${initialSession.sessionId}:${microExerciseId}:micro`;
      try {
        const res = await fetch(`/api/wordlab/session/${initialSession.sessionId}/submit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            exerciseId: microExerciseId,
            submittedResponse: optionId,
            durationMs: 2000,
            idempotencyKey,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.feedback) return null;
        return { correct: Boolean(data.feedback.correct), feedbackTr: String(data.feedback.fitExplanationTr) };
      } catch {
        return null;
      }
    },
    [initialSession.sessionId],
  );

  const goNext = useCallback(() => {
    setFeedback(null);
    setSelectedOption(null);
    setRecallInput("");
    setError(null);
    if (currentIdx + 1 >= exercises.length) {
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
    }
  }, [currentIdx, exercises.length]);

  // Keyboard shortcuts (1-5 for options, H for hint, Enter for next after feedback)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (feedback && e.key === "Enter") {
        e.preventDefault();
        goNext();
        return;
      }
      if (!feedback && current && (e.key === "h" || e.key === "H")) {
        e.preventDefault();
        requestHint();
        return;
      }
      if (!feedback && current?.options && ["1", "2", "3", "4", "5"].includes(e.key)) {
        const opt = current.options[Number(e.key) - 1];
        if (opt && !eliminatedIds.has(opt.id)) {
          setSelectedOption(opt.id);
          submitAnswer(opt.id);
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, eliminatedIds, feedback, goNext, requestHint, submitAnswer]);

  if (exercises.length === 0) {
    return (
      <section className="max-w-2xl rounded-3xl border border-line bg-card p-6">
        <p className="text-xs uppercase tracking-[0.16em] text-gold">
          {initialSession.mode === "revenge" ? "Rövanş Turu" : "Günlük Antrenman"}
        </p>
        <h1 className="mt-2 font-serif text-3xl text-ink">
          {initialSession.mode === "revenge"
            ? "Şu an bekleyen rövanş hatan yok."
            : "Bugün için çözülecek yeni alıştırma bulunamadı."}
        </h1>
        <p className="mt-2 text-sm text-muted">
          Günlük antrenmanlarına devam ettikçe zorlandığın kelimeler burada alternatif bağlamlarla karşına çıkar.
        </p>
        <Link href="/kelime" className="mt-5 inline-block rounded-full bg-pine px-5 py-2.5 text-sm font-semibold">
          WordLab Paneline Dön
        </Link>
      </section>
    );
  }

  if (finished) {
    const hasExactBreakdown =
      summaryStats.independentCorrect + summaryStats.assistedCorrect === summaryStats.correct;
    const accuracyPct = exercises.length > 0 ? Math.round((summaryStats.correct / exercises.length) * 100) : 0;

    return (
      <section className="max-w-2xl rounded-3xl border border-line bg-card p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.16em] text-gold">
          {initialSession.mode === "revenge" ? "Rövanş Tamamlandı" : "Günlük Antrenman Tamamlandı"}
        </p>
        <h1 className="mt-2 font-serif text-3xl text-ink">
          {summaryStats.correct} / {exercises.length} doğru çözüm
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Her kelime için tekrar tarihin bağımsız çözüm performansına göre güncellendi. İpuçlu doğrular bir sonraki gün tekrar kontrol edilir.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
          <div className="min-w-0 rounded-2xl border border-line bg-paper p-2.5 sm:p-3.5">
            <p className="text-[10px] uppercase tracking-[0.05em] text-muted sm:text-[11px] sm:tracking-[0.12em]">
              Tamamlanan
            </p>
            <p className="mt-1 font-serif text-2xl text-ink">{summaryStats.completed}</p>
          </div>
          {hasExactBreakdown ? (
            <>
              <div className="min-w-0 rounded-2xl border border-line bg-paper p-2.5 sm:p-3.5">
                <p className="text-[10px] uppercase tracking-[0.05em] text-muted sm:text-[11px] sm:tracking-[0.12em]">
                  Bağımsız Doğru
                </p>
                <p className="mt-1 font-serif text-2xl text-teal">{summaryStats.independentCorrect}</p>
              </div>
              <div className="min-w-0 rounded-2xl border border-line bg-paper p-2.5 sm:p-3.5">
                <p className="text-[10px] uppercase tracking-[0.05em] text-muted sm:text-[11px] sm:tracking-[0.12em]">
                  İpuçlu Doğru
                </p>
                <p className="mt-1 font-serif text-2xl text-ink">{summaryStats.assistedCorrect}</p>
              </div>
            </>
          ) : (
            <>
              <div className="min-w-0 rounded-2xl border border-line bg-paper p-2.5 sm:p-3.5">
                <p className="text-[10px] uppercase tracking-[0.05em] text-muted sm:text-[11px] sm:tracking-[0.12em]">
                  Doğru Çözüm
                </p>
                <p className="mt-1 font-serif text-2xl text-teal">{summaryStats.correct}</p>
              </div>
              <div className="min-w-0 rounded-2xl border border-line bg-paper p-2.5 sm:p-3.5">
                <p className="text-[10px] uppercase tracking-[0.05em] text-muted sm:text-[11px] sm:tracking-[0.12em]">
                  Başarı Oranı
                </p>
                <p className="mt-1 font-serif text-2xl text-ink">%{accuracyPct}</p>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/kelime" className="rounded-full bg-pine px-5 py-2.5 text-sm font-semibold">
            WordLab Paneline Dön
          </Link>
          {initialSession.mode === "revenge" ? (
            <Link
              href="/kelime/rovans"
              className="rounded-full border border-pine bg-paper px-5 py-2.5 text-sm font-semibold text-pine hover:bg-pine hover:text-pine-ink"
            >
              Kalan hataları kontrol et
            </Link>
          ) : null}
          <Link
            href="/kelime/koleksiyon"
            className="rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:border-pine"
          >
            Kelime Koleksiyonum
          </Link>
          <Link
            href="/bugun"
            className="rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-medium text-muted hover:text-ink"
          >
            Bugünkü Plana Git
          </Link>
        </div>
      </section>
    );
  }

  const kindInfo = KIND_LABELS[current.kind];
  const progressPct = Math.round(((currentIdx + (feedback ? 1 : 0)) / exercises.length) * 100);
  const filledAnswer =
    feedback && current.kind !== "word_detective"
      ? current.options?.find((o) => o.id === feedback.correctOptionId)?.text ?? feedback.lemma
      : undefined;

  return (
    <section className="max-w-2xl">
      <div className="flex items-center justify-between gap-3 text-xs text-muted">
        <span className="font-semibold uppercase tracking-[0.16em] text-gold">
          {initialSession.mode === "revenge" ? "Rövanş" : "WordLab Günlük"} · {currentIdx + 1} / {exercises.length}
        </span>
        <span>{kindInfo.badge} · {formatWordLabDomainTr(current.domain)}</span>
      </div>

      <div
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper"
        role="progressbar"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-pine transition-all duration-300 motion-reduce:transition-none"
          style={{ width: `${Math.max(5, progressPct)}%` }}
        />
      </div>

      <article className="mt-5 rounded-3xl border border-line bg-card p-5 sm:p-6" aria-busy={busy}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink">
            {kindInfo.badge}
          </span>
          {!feedback && revealedHintLevel < current.maxHints ? (
            <button
              type="button"
              disabled={busy}
              onClick={requestHint}
              className="rounded-full border border-pine/40 bg-paper px-3.5 py-1.5 text-xs font-semibold text-pine transition hover:bg-pine hover:text-pine-ink disabled:opacity-50"
            >
              {busyAction === "hint" ? "İpucu alınıyor…" : `Röntgen İpucu (${revealedHintLevel}/${current.maxHints})`}
            </button>
          ) : null}
        </div>

        <p className="mt-3 text-sm text-muted">{kindInfo.instruction}</p>

        {current.coverageNote ? (
          <p className="mt-2 rounded-xl border border-line bg-paper px-3 py-2 text-xs text-muted">
            {current.coverageNote}
          </p>
        ) : null}

        <div className="mt-4">
          <ResonanceSentence
            sentence={current.sentence}
            signals={feedback ? feedback.resolvedSignals : current.revealedSignals}
            visibleHintLevel={revealedHintLevel}
            revealAll={Boolean(feedback)}
            highlightedSpan={current.highlightedSpan}
            filledAnswer={filledAnswer}
            scanActive={revealedHintLevel > 0 || Boolean(feedback)}
          />
        </div>

        {current.revealedHints.length > 0 && !feedback ? (
          <div className="mt-4 space-y-2">
            {current.revealedHints.map((h) => (
              <div
                key={h.level}
                className="rounded-xl border border-pine/25 bg-paper px-3.5 py-2.5 text-xs leading-5 text-ink"
              >
                <span className="mr-1.5 font-bold uppercase tracking-[0.12em] text-pine">
                  İpucu {h.level}:
                </span>
                {h.textTr}
              </div>
            ))}
          </div>
        ) : null}

        {current.kind === "active_recall" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitAnswer(recallInput);
            }}
            className="mt-5 space-y-3"
          >
            {current.meaningCueTr ? (
              <p className="text-sm text-ink">
                <span className="text-muted">Anlam ipucu:</span> <strong>{current.meaningCueTr}</strong>
              </p>
            ) : null}
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={recallInput}
                disabled={Boolean(feedback) || busy}
                onChange={(e) => setRecallInput(e.target.value)}
                placeholder="İngilizce kelimeyi yaz…"
                autoComplete="off"
                className="flex-1 rounded-2xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-pine focus:outline-none"
              />
              <button
                type="submit"
                disabled={Boolean(feedback) || busy || !recallInput.trim()}
                className="rounded-full bg-pine px-5 py-3 text-sm font-semibold disabled:opacity-50"
              >
                {busyAction === "submit" ? "Kontrol ediliyor…" : "Kontrol Et"}
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 grid gap-2.5" role="radiogroup" aria-label="Seçenekler">
            {(current.options ?? []).map((opt, idx) => {
              const isEliminated = eliminatedIds.has(opt.id) && !feedback;
              const isSelected = selectedOption === opt.id;
              const isCorrectOpt = feedback?.correctOptionId === opt.id;
              const isWrongPicked = feedback && isSelected && !isCorrectOpt;

              let btnClass =
                "flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition";
              if (isCorrectOpt) {
                btnClass += " border-teal bg-teal/10 font-semibold text-ink";
              } else if (isWrongPicked) {
                btnClass += " border-clay bg-clay/10 text-ink";
              } else if (isEliminated) {
                btnClass += " border-line/50 bg-paper/40 text-muted line-through opacity-50";
              } else {
                btnClass += " border-line bg-paper/60 text-ink hover:border-pine";
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(feedback) || busy || isEliminated}
                  onClick={() => {
                    setSelectedOption(opt.id);
                    submitAnswer(opt.id);
                  }}
                  className={btnClass}
                >
                  <span className="flex items-center gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-line bg-card text-xs font-bold uppercase text-muted">
                      {displayOptionLetter(idx)}
                    </span>
                    <span>{opt.text}</span>
                  </span>
                  <span className="text-xs font-semibold">
                    {isCorrectOpt
                      ? "✓ Doğru"
                      : isWrongPicked
                      ? "✕ Seçimin"
                      : isEliminated
                      ? "Elendi"
                      : busyAction === "submit" && isSelected
                      ? "Kontrol…"
                      : `${idx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {error ? (
          <p role="alert" className="mt-3 text-xs font-medium text-clay">
            {error}
          </p>
        ) : null}
      </article>

      {feedback ? (
        <SemanticFeedbackCard
          key={feedback.exerciseId}
          feedback={feedback}
          displayedOptions={current.options}
          onMicroSubmit={handleMicroSubmit}
          onNext={goNext}
          nextLabel={currentIdx + 1 >= exercises.length ? "Özeti Gör →" : "Sonraki alıştırma →"}
        />
      ) : null}
    </section>
  );
}
