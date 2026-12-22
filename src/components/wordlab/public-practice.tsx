"use client";

import { useState } from "react";
import Link from "next/link";
import { displayOptionLetter } from "@/modules/wordlab/option-shuffle";
import type { ClientExercise, ClientFeedbackCard } from "@/server/wordlab";
import { ResonanceSentence } from "./resonance-sentence";
import { SemanticFeedbackCard } from "./feedback-card";
import { formatWordLabDomainTr } from "./labels";

export function PublicWordLabPractice({ initialItems }: { initialItems: ClientExercise[] }) {
  const [items, setItems] = useState<ClientExercise[]>(initialItems);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<ClientFeedbackCard | null>(null);
  const [busyAction, setBusyAction] = useState<"hint" | "submit" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const busy = busyAction !== null;

  const current = items[idx];
  if (!current) {
    return (
      <div className="rounded-3xl border border-line bg-card p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Ücretsiz Önizleme</p>
        <h3 className="mt-2 font-serif text-xl text-ink">Canlı deneme henüz yayında değil</h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          Anonim alıştırmalar yalnızca editoryal olarak onaylanmış bir içerik sürümü yayınlandıktan sonra açılır.
          Starter veya taslak paketler herkese açık denemede kullanılmaz.
        </p>
      </div>
    );
  }

  const hintLevel = current.revealedHints.length as 0 | 1 | 2 | 3;
  const eliminated = new Set(
    current.revealedHints.map((h) => h.eliminatedOptionId).filter((id): id is string => Boolean(id)),
  );

  async function revealHint() {
    if (busy || feedback || hintLevel >= current.maxHints) return;
    setBusyAction("hint");
    setError(null);
    try {
      const res = await fetch("/api/wordlab/public", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "hint",
          exerciseId: current.exerciseId,
          level: (hintLevel + 1) as 1 | 2 | 3,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "İpucu alınamadı. Lütfen tekrar dene.");
        return;
      }
      setItems((prev) =>
        prev.map((item, i) =>
          i === idx
            ? { ...item, revealedHints: data.revealedHints, revealedSignals: data.revealedSignals }
            : item,
        ),
      );
    } catch {
      setError("Bağlantı hatası nedeniyle ipucu alınamadı. Lütfen tekrar dene.");
    } finally {
      setBusyAction(null);
    }
  }

  async function submitChoice(optionId: string) {
    if (busy || feedback) return;
    setPicked(optionId);
    setBusyAction("submit");
    setError(null);
    try {
      const res = await fetch("/api/wordlab/public", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          exerciseId: current.exerciseId,
          submittedOptionId: optionId,
          hintsUsed: hintLevel,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.feedback) {
        setPicked(null);
        setError(data.error ?? "Cevap kontrol edilemedi. Lütfen tekrar dene.");
        return;
      }
      setFeedback(data.feedback);
    } catch {
      setPicked(null);
      setError("Bağlantı hatası nedeniyle cevap kontrol edilemedi. Lütfen tekrar dene.");
    } finally {
      setBusyAction(null);
    }
  }

  function nextDemo() {
    setPicked(null);
    setFeedback(null);
    setError(null);
    setIdx((i) => (i + 1) % items.length);
  }

  return (
    <div
      className="rounded-3xl border border-line bg-card p-5 shadow-[0_24px_60px_-36px_rgba(23,36,59,0.28)] sm:p-6"
      aria-busy={busy}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-pine px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-pine-ink">
            Canlı Deneme · {idx + 1}/{items.length}
          </span>
          <span className="text-xs text-muted">Bağlam Avı · {formatWordLabDomainTr(current.domain)}</span>
        </div>
        {!feedback && hintLevel < current.maxHints ? (
          <button
            type="button"
            disabled={busy}
            onClick={revealHint}
            className="rounded-full border border-pine/40 bg-paper px-3.5 py-1.5 text-xs font-semibold text-pine transition hover:bg-pine hover:text-pine-ink disabled:opacity-50"
          >
            {busyAction === "hint" ? "İpucu alınıyor…" : `Röntgen İpucu (${hintLevel}/${current.maxHints})`}
          </button>
        ) : null}
      </div>

      <div className="mt-4">
        <ResonanceSentence
          sentence={current.sentence}
          signals={feedback ? feedback.resolvedSignals : current.revealedSignals}
          visibleHintLevel={hintLevel}
          revealAll={Boolean(feedback)}
          filledAnswer={
            feedback
              ? current.options?.find((o) => o.id === feedback.correctOptionId)?.text
              : undefined
          }
          scanActive={hintLevel > 0 || Boolean(feedback)}
        />
      </div>

      {current.revealedHints.length > 0 && !feedback ? (
        <div className="mt-3 space-y-2">
          {current.revealedHints.map((h) => (
            <p key={h.level} className="rounded-xl border border-pine/25 bg-paper px-3 py-2 text-xs text-ink">
              <strong className="text-pine">İpucu {h.level}:</strong> {h.textTr}
            </p>
          ))}
        </div>
      ) : null}

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {(current.options ?? []).map((opt, idx) => {
          const isEliminated = eliminated.has(opt.id) && !feedback;
          const isCorrect = feedback?.correctOptionId === opt.id;
          const isWrong = feedback && picked === opt.id && !isCorrect;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={Boolean(feedback) || busy || isEliminated}
              onClick={() => submitChoice(opt.id)}
              className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left text-sm transition ${
                isCorrect
                  ? "border-teal bg-teal/10 font-semibold text-ink"
                  : isWrong
                  ? "border-clay bg-clay/10 text-ink"
                  : isEliminated
                  ? "border-line/50 bg-paper/40 text-muted line-through opacity-50"
                  : "border-line bg-paper/60 text-ink hover:border-pine"
              }`}
            >
              <span>
                <strong className="mr-2 uppercase text-muted">{displayOptionLetter(idx)})</strong>
                {opt.text}
              </span>
              {isCorrect ? <span className="text-xs font-bold text-teal">✓</span> : null}
              {isWrong ? <span className="text-xs font-bold text-clay">✕</span> : null}
              {isEliminated ? <span className="text-xs font-medium text-muted">Elendi</span> : null}
            </button>
          );
        })}
      </div>

      {error ? (
        <p role="alert" className="mt-3 text-xs font-medium text-clay">
          {error}
        </p>
      ) : null}

      {feedback ? (
        <>
          <SemanticFeedbackCard
            key={feedback.exerciseId}
            feedback={feedback}
            displayedOptions={current.options}
            onNext={nextDemo}
            nextLabel="Diğer Örneği Dene →"
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-pine/30 bg-paper px-4 py-3 text-sm">
            <span className="text-muted">
              İlerlemeni, tekrar takvimini ve kişisel kelime koleksiyonunu kaydetmek için giriş yap.
            </span>
            <Link href="/giris" className="rounded-full bg-pine px-4 py-2 text-xs font-semibold">
              Giriş Yap / Kayıt Ol →
            </Link>
          </div>
        </>
      ) : null}
    </div>
  );
}
