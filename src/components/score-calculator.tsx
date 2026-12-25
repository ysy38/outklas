"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { yokdilBands } from "@/content/yokdil";
import { ydsBlueprint } from "@/modules/exam/blueprint";
import { YDS_QUESTIONS, correctsForScore, nextYdsLevel, targetBenchmarks, toeflForYds, ydsLevel, ydsPoints } from "@/modules/exam/yds-points";

type Paper = "yds" | "yokdil";
type Mode = "total" | "target" | "section";
type Row = { id: string; title: string; count: number };

const rowsFor: Record<Paper, Row[]> = {
  yds: ydsBlueprint.bands.map((band) => ({ id: band.section, title: band.title, count: band.to - band.from + 1 })),
  yokdil: yokdilBands.map((band) => ({ id: band.id, title: band.title, count: band.count })),
};

const papers: { id: Paper; label: string }[] = [
  { id: "yds", label: "YDS · e-YDS" },
  { id: "yokdil", label: "YÖKDİL · e-YÖKDİL" },
];

const modeTabs: readonly { id: Mode; label: string }[] = [
  { id: "total", label: "Doğrudan puan" },
  { id: "target", label: "Hedef puandan kaç net?" },
  { id: "section", label: "Bölüm bölüm" },
];

const presets = targetBenchmarks.map((row) => row.score);

const ring = 2 * Math.PI * 52;

function format(value: number) {
  return value.toLocaleString("tr-TR");
}

export function ScoreCalculator() {
  const [mode, setMode] = useState<Mode>("total");
  const [paper, setPaper] = useState<Paper>("yds");
  const [totalInput, setTotalInput] = useState("");
  const [targetInput, setTargetInput] = useState("");
  const [cancelledInput, setCancelledInput] = useState("");
  const [correct, setCorrect] = useState<Record<string, number>>({});

  const cancelled = mode === "section" ? 0 : clampCount(cancelledInput, 20);
  const valid = YDS_QUESTIONS - cancelled;
  const rows = rowsFor[paper];
  const valueOf = (row: Row) => Math.min(row.count, correct[row.id] ?? 0);
  const sectionTotal = rows.reduce((sum, row) => sum + valueOf(row), 0);
  const typedTotal = totalInput === "" ? null : clampCount(totalInput, valid);
  const parsedTarget = targetInput === "" ? null : clampScore(targetInput);
  const requiredCorrect = parsedTarget == null ? 0 : correctsForScore(parsedTarget, valid);
  const allowedWrong = Math.max(0, valid - requiredCorrect);
  const total = mode === "section" ? sectionTotal : mode === "target" ? requiredCorrect : (typedTotal ?? 0);
  const hasInput =
    mode === "section"
      ? sectionTotal > 0 || Object.keys(correct).length > 0
      : mode === "target"
        ? targetInput !== ""
        : totalInput !== "";
  const score = ydsPoints(total, valid);
  const level = ydsLevel(score);
  const toefl = toeflForYds(score);
  const next = nextYdsLevel(total, valid);
  const each = ydsPoints(1, valid);
  const trackedRef = useRef(false);
  const tabIndex = modeTabs.findIndex((tab) => tab.id === mode);

  useEffect(() => {
    if (hasInput && !trackedRef.current) {
      trackedRef.current = true;
      trackEvent("score_calculate", { paper, mode });
    }
  }, [hasInput, paper, mode]);

  function set(row: Row, value: number) {
    const clamped = Math.max(0, Math.min(row.count, Math.floor(value)));
    setCorrect((current) => ({ ...current, [row.id]: clamped }));
  }

  function write(row: Row, raw: string) {
    if (raw === "") {
      setCorrect((current) => {
        const copy = { ...current };
        delete copy[row.id];
        return copy;
      });
      return;
    }
    const parsed = Number(raw);
    set(row, Number.isFinite(parsed) ? parsed : 0);
  }

  function pickPreset(target: number) {
    if (mode === "target") {
      setTargetInput(String(target));
    } else {
      setTotalInput(String(correctsForScore(target, valid)));
    }
  }

  return (
    <div className="glass rounded-[32px] border border-line p-4 sm:p-6">
      <div className="relative grid grid-cols-3 rounded-full border border-line bg-paper/80 p-1 text-xs sm:text-sm">
        <span
          aria-hidden
          className="absolute inset-y-1 left-1 w-[calc(33.333%-0.2rem)] rounded-full bg-card shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
          style={{ transform: `translateX(${tabIndex * 100}%)` }}
        />
        {modeTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={mode === tab.id}
            onClick={() => setMode(tab.id)}
            className={`relative rounded-full px-2 py-2.5 leading-tight transition-colors sm:px-3 ${mode === tab.id ? "text-ink" : "text-muted"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="min-w-0">
          {mode === "total" ? (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="rounded-2xl border border-line bg-card/70 px-4 py-4">
                  <span className="text-sm text-muted">Toplam doğru (net)</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={valid}
                    value={totalInput}
                    placeholder="0"
                    onChange={(event) => setTotalInput(event.target.value)}
                    className="mt-2 w-full bg-transparent font-serif text-5xl outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <span className="mt-1 block text-xs text-muted">en fazla {valid}</span>
                </label>
                <label className="rounded-2xl border border-line bg-card/70 px-4 py-4">
                  <span className="text-sm text-muted">İptal edilen soru</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={20}
                    value={cancelledInput}
                    placeholder="0"
                    onChange={(event) => setCancelledInput(event.target.value)}
                    className="mt-2 w-full bg-transparent font-serif text-5xl outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <span className="mt-1 block text-xs text-muted">yoksa boş bırak</span>
                </label>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted">Hızlı hedef seç:</span>
                {presets.map((preset) => {
                  const active = hasInput && total === correctsForScore(preset, valid);
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => pickPreset(preset)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active ? "border-pine bg-pine text-cream" : "border-line bg-card/70 text-ink hover:border-pine"
                      }`}
                    >
                      {preset} puan
                    </button>
                  );
                })}
              </div>
            </>
          ) : mode === "target" ? (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="rounded-2xl border border-line bg-card/70 px-4 py-4">
                  <span className="text-sm text-muted">Hedef puan (0–100)</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={100}
                    value={targetInput}
                    placeholder="70"
                    onChange={(event) => setTargetInput(event.target.value)}
                    className="mt-2 w-full bg-transparent font-serif text-5xl outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <span className="mt-1 block text-xs text-muted">Örn. 55, 65, 70, 80 veya 90</span>
                </label>
                <label className="rounded-2xl border border-line bg-card/70 px-4 py-4">
                  <span className="text-sm text-muted">İptal edilen soru</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={20}
                    value={cancelledInput}
                    placeholder="0"
                    onChange={(event) => setCancelledInput(event.target.value)}
                    className="mt-2 w-full bg-transparent font-serif text-5xl outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <span className="mt-1 block text-xs text-muted">yoksa boş bırak</span>
                </label>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted">Hızlı hedef seç:</span>
                {presets.map((preset) => {
                  const active = parsedTarget === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => pickPreset(preset)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active ? "border-pine bg-pine text-cream" : "border-line bg-card/70 text-ink hover:border-pine"
                      }`}
                    >
                      {preset} puan
                    </button>
                  );
                })}
              </div>
              {parsedTarget != null ? (
                <div className="mt-5 rounded-2xl border border-pine/30 bg-card/80 p-4 sm:p-5">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-muted">Gereken doğru (net)</p>
                      <p className="mt-1 font-serif text-3xl text-ink">{requiredCorrect} doğru</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">Yanlış veya boş hakkı</p>
                      <p className="mt-1 font-serif text-3xl text-ink">{allowedWrong} soru</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">YDS harf düzeyi</p>
                      <p className="mt-1 font-serif text-3xl text-ink">{level ?? "50 altı"}</p>
                    </div>
                  </div>
                  <p className="mt-4 border-t border-line pt-3 text-sm leading-6 text-muted">
                    {valid} geçerli soruda en az <strong className="font-medium text-ink">{requiredCorrect} doğru</strong> yaptığında puanın{" "}
                    <strong className="font-medium text-ink">{format(score)}</strong> olur. YÖKDİL belgesinde harf düzeyi yazmaz; doğrudan puan yazılır.
                    {toefl != null ? ` ÖSYM TOEFL iBT eşdeğeri yaklaşık ${toefl}.` : ""}
                  </p>
                  <p className="mt-2 text-xs text-muted">
                    Bu doğruların bölümlere göre dağılımını{" "}
                    <Link href="/yds-70-80-90-nasil-alinir" className="link-underline text-pine">
                      YDS 70, 80, 90 hata bütçesi rehberinde
                    </Link>{" "}
                    inceleyebilirsin.
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-sm text-muted">Hedef puanını yaz ya da yukarıdaki çiplerden birini seç; gereken en az doğru sayısını ve hata hakkını hemen gör.</p>
              )}
            </>
          ) : (
            <>
              <div className="relative grid grid-cols-2 rounded-full border border-line bg-paper/80 p-1 text-sm">
                <span
                  aria-hidden
                  className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-card shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                  style={{ transform: paper === "yds" ? "translateX(0)" : "translateX(100%)" }}
                />
                {papers.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={paper === item.id}
                    onClick={() => setPaper(item.id)}
                    className={`relative rounded-full px-3 py-2.5 transition-colors ${paper === item.id ? "text-ink" : "text-muted"}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted">Her bölümde kaç doğru beklediğini yaz. İptal edilen soru varsa toplam doğru veya hedef puan moduna geç.</p>
              <ul className="mt-4 space-y-2">
                {rows.map((row) => {
                  const value = valueOf(row);
                  const stored = correct[row.id];
                  return (
                    <li key={row.id} className="rounded-2xl border border-line bg-card/70 px-3 py-3 transition hover:border-pine/50 sm:px-4">
                      <div className="flex items-center justify-between gap-2 sm:gap-3">
                        <div className="min-w-0">
                          <p className="text-[15px] leading-snug sm:text-base">{row.title}</p>
                          <p className="text-xs text-muted">
                            {row.count} soru{value > 0 ? ` · ${format(ydsPoints(value))} puan` : ""}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            aria-label={`${row.title} bir azalt`}
                            onClick={() => set(row, value - 1)}
                            className="grid h-9 w-9 place-items-center rounded-full border border-line text-lg leading-none text-muted transition hover:border-pine hover:text-ink"
                          >
                            −
                          </button>
                          <label>
                            <span className="sr-only">{row.title} doğru sayısı</span>
                            <input
                              type="number"
                              inputMode="numeric"
                              min={0}
                              max={row.count}
                              value={stored == null ? "" : value}
                              placeholder="0"
                              onChange={(event) => write(row, event.target.value)}
                              className="w-12 rounded-xl border border-line bg-paper px-1 py-1.5 text-center outline-none [appearance:textfield] focus:border-pine [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            />
                          </label>
                          <button
                            type="button"
                            aria-label={`${row.title} bir artır`}
                            onClick={() => set(row, value + 1)}
                            className="grid h-9 w-9 place-items-center rounded-full border border-line text-lg leading-none text-muted transition hover:border-pine hover:text-ink"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <span className="mt-3 block h-1 overflow-hidden rounded-full bg-paper">
                        <span
                          className="block h-full rounded-full bg-pine transition-[width] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                          style={{ width: `${(value / row.count) * 100}%` }}
                        />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          <div className="sticky bottom-3 z-10 mt-4 flex items-center justify-between gap-4 rounded-full bg-pine py-2.5 pl-5 pr-2.5 text-cream shadow-[0_20px_40px_-20px_rgba(8,62,67,0.8)] lg:hidden" aria-hidden>
            <span className="text-sm">{total} / {valid} doğru</span>
            <span className="rounded-full bg-cream/15 px-4 py-1.5 font-serif text-xl leading-none">{format(score)} puan</span>
          </div>
        </div>

        <aside className="self-start rounded-[28px] border border-line bg-card p-5 text-center lg:sticky lg:top-24" aria-live="polite">
          <div className="relative mx-auto h-36 w-36">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--line)" strokeWidth="8" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="var(--pine)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={ring}
                strokeDashoffset={ring * (1 - score / 100)}
                className="transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
              />
            </svg>
            <div className="absolute inset-0 grid place-content-center">
              <p className="font-serif text-4xl leading-none tracking-tight">{format(score)}</p>
              <p className="mt-1 text-xs text-muted">puan</p>
            </div>
          </div>
          <p className="mt-4 text-sm">
            {total} / {valid} doğru{level ? ` · ${level} düzeyi` : ""}
          </p>
          {toefl != null ? <p className="mt-1 text-xs text-muted">ÖSYM TOEFL iBT eşdeğeri: ~{toefl}</p> : null}
          <p className="mt-2 text-sm leading-6 text-muted">
            {!hasInput
              ? `Her doğru ${format(each)} puan.`
              : mode === "target"
                ? `${allowedWrong} yanlış veya boş hakkın var.`
                : next
                  ? `${next.id} düzeyi için ${next.need} doğru daha gerekir.`
                  : "90’ı geçtin. A düzeyindesin."}
          </p>
          <p className="mt-4 border-t border-line pt-4 text-xs leading-5 text-muted">
            Yanlış ve boş puanı düşürmez.{cancelled > 0 ? ` ${valid} soru geçerli.` : ""}
          </p>
          {hasInput ? (
            <button
              type="button"
              onClick={() => {
                setTotalInput("");
                setTargetInput("");
                setCancelledInput("");
                setCorrect({});
              }}
              className="mt-4 text-sm text-pine"
            >
              Sıfırla
            </button>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function clampCount(raw: string, max: number) {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return 0;
  return Math.max(0, Math.min(max, Math.floor(parsed)));
}

function clampScore(raw: string) {
  const parsed = Number(raw.replace(",", "."));
  if (!Number.isFinite(parsed)) return 0;
  return Math.max(0, Math.min(100, parsed));
}
