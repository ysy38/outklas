"use client";

import { useState } from "react";
import type { WordPack } from "@/modules/wordlab/schema";

type EditorialSenseRow = {
  id: string;
  lemma: string;
  pos: string;
  senseKey: string;
  definitionEn: string;
  definitionTr: string;
  polarity: string;
  status: string;
  editorialNotes: string | null;
  runId: string | null;
  pack: WordPack;
  reviewEvidence: {
    gateStatus?: string;
    repaired?: boolean;
    blindAgreementRate?: number;
    rejectionReasons?: string[];
    audit?: { passed?: boolean; criticalIssues?: string[] } | null;
  } | null;
};

export function WordLabEditorialReview({ initialRows }: { initialRows: EditorialSenseRow[] }) {
  const [rows, setRows] = useState(initialRows);
  const [filter, setFilter] = useState<"all" | "staging" | "published" | "rejected">("staging");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notesById, setNotesById] = useState<Record<string, string>>({});

  const visible = rows.filter((r) => (filter === "all" ? true : r.status === filter));

  async function setStatus(senseId: string, status: "staging" | "published" | "rejected") {
    setBusyId(senseId);
    try {
      const res = await fetch("/api/wordlab/admin/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senseId,
          status,
          editorialNotes: notesById[senseId] ?? undefined,
        }),
      });
      if (!res.ok) return;
      setRows((prev) =>
        prev.map((r) =>
          r.id === senseId
            ? { ...r, status, editorialNotes: notesById[senseId] ?? r.editorialNotes }
            : r,
        ),
      );
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["staging", `İnceleme Bekleyen (${rows.filter((r) => r.status === "staging").length})`],
            ["published", `Yayında (${rows.filter((r) => r.status === "published").length})`],
            ["rejected", `Reddedilen (${rows.filter((r) => r.status === "rejected").length})`],
            ["all", `Tümü (${rows.length})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              filter === key
                ? "bg-pine text-pine-ink"
                : "border border-line bg-card text-muted hover:border-pine hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-line bg-card p-5 text-sm text-muted">
          Bu filtrede WordPack bulunmuyor.
        </p>
      ) : (
        <div className="space-y-4">
          {visible.map((row) => {
            const blindPct =
              row.reviewEvidence?.blindAgreementRate !== undefined
                ? `${Math.round(row.reviewEvidence.blindAgreementRate * 100)}%`
                : "—";
            return (
              <article key={row.id} className="rounded-3xl border border-line bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-2xl text-ink">{row.lemma}</h3>
                      <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 text-xs text-muted">
                        {row.pos} · {row.senseKey}
                      </span>
                      <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 text-xs font-semibold text-ink">
                        {row.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink">{row.definitionTr}</p>
                    <p className="text-xs text-muted">{row.definitionEn}</p>
                  </div>
                  <div className="text-right text-xs text-muted">
                    <p>Kör hakem uyumu: <strong className="text-ink">{blindPct}</strong></p>
                    {row.runId ? <p className="mt-0.5">Run: {row.runId}</p> : null}
                  </div>
                </div>

                {row.editorialNotes ? (
                  <p className="mt-3 rounded-xl border border-line bg-paper px-3 py-2 text-xs text-muted">
                    Not: {row.editorialNotes}
                  </p>
                ) : null}

                <details className="mt-3 rounded-2xl border border-line bg-paper/60 px-3.5 py-2.5 text-xs">
                  <summary className="cursor-pointer font-semibold text-ink">
                    4 Akademik Bağlam, Eşdizimler ve Aktif Hatırlama ({row.pack.contexts.length} bağlam)
                  </summary>
                  <div className="mt-3 space-y-2.5">
                    {row.pack.contexts.map((ctx) => (
                      <div key={ctx.exerciseId} className="rounded-xl border border-line bg-card p-3">
                        <p className="font-semibold uppercase tracking-[0.1em] text-gold">
                          {ctx.kind} · {ctx.domain} · Doğru: {ctx.correctOptionId}
                        </p>
                        <p className="mt-1 text-sm text-ink">{ctx.sentence}</p>
                        <p className="mt-1 text-muted">
                          Seçenekler: {ctx.options.map((o) => `${o.id}) ${o.text}`).join(" · ")}
                        </p>
                        <p className="mt-1 text-muted">Açıklama: {ctx.fitExplanationTr}</p>
                      </div>
                    ))}
                    <div className="rounded-xl border border-line bg-card p-3">
                      <p className="font-semibold uppercase tracking-[0.1em] text-gold">Aktif Hatırlama</p>
                      <p className="mt-1 text-sm text-ink">{row.pack.activeRecall.promptSentence}</p>
                      <p className="mt-1 text-muted">
                        Kabul edilenler: {row.pack.activeRecall.acceptedVariants.join(", ")}
                      </p>
                    </div>
                  </div>
                </details>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    placeholder="Editoryal not (isteğe bağlı)…"
                    value={notesById[row.id] ?? ""}
                    onChange={(e) => setNotesById((prev) => ({ ...prev, [row.id]: e.target.value }))}
                    className="flex-1 rounded-xl border border-line bg-paper px-3 py-1.5 text-xs text-ink"
                  />
                  <button
                    type="button"
                    disabled={busyId === row.id || row.status === "published"}
                    onClick={() => setStatus(row.id, "published")}
                    className="rounded-full bg-pine px-4 py-1.5 text-xs font-semibold disabled:opacity-40"
                  >
                    Onayla ve Yayınla
                  </button>
                  <button
                    type="button"
                    disabled={busyId === row.id || row.status === "rejected"}
                    onClick={() => setStatus(row.id, "rejected")}
                    className="rounded-full border border-clay/40 bg-paper px-4 py-1.5 text-xs font-semibold text-clay disabled:opacity-40"
                  >
                    Reddet
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
