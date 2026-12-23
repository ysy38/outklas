import { brand } from "@/brand";
import { ESSENTIAL_100_UNITS } from "./essential-100";
import { buildCampaignUrl } from "./marketing";
import type { CollectionManifest, PublishableVocabEntry } from "./publishing";
import { renderQrSvg } from "./qr";

function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Escapes text for CSS double-quoted `content: "..."` strings.
 * Intentionally does NOT emit HTML entities (such as `&amp;`), which would render literally in CSS.
 */
function escCssString(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\r?\n/g, " ");
}

/**
 * Highlights BOTH the target word (distinct dark ink + acid-lime pill) and contextual clue signals
 * (olive underline highlight) without overlapping spans.
 */
function highlightExampleSentence(
  sentence: string,
  targetSurfaceForm: string | undefined,
  signals: PublishableVocabEntry["signals"],
): string {
  type Mark = { start: number; end: number; kind: "target" | "signal"; role: string };
  const marks: Mark[] = [];

  if (targetSurfaceForm) {
    const idx = sentence.toLowerCase().indexOf(targetSurfaceForm.toLowerCase());
    if (idx >= 0) {
      marks.push({ start: idx, end: idx + targetSurfaceForm.length, kind: "target", role: "Hedef kelime" });
    }
  }

  for (const sig of signals) {
    const idx = sentence.toLowerCase().indexOf(sig.spanText.toLowerCase());
    if (idx < 0) continue;
    const end = idx + sig.spanText.length;
    if (!marks.some((m) => !(end <= m.start || idx >= m.end))) {
      marks.push({ start: idx, end, kind: "signal", role: sig.role });
    }
  }

  marks.sort((a, b) => a.start - b.start);

  let out = "";
  let cursor = 0;
  for (const m of marks) {
    if (m.start > cursor) out += esc(sentence.slice(cursor, m.start));
    const cls = m.kind === "target" ? "target-pill" : "sig-highlight";
    out += `<span class="${cls}" title="${esc(m.role)}">${esc(sentence.slice(m.start, m.end))}</span>`;
    cursor = m.end;
  }
  if (cursor < sentence.length) out += esc(sentence.slice(cursor));
  return out;
}

const POS_TR: Record<string, string> = {
  verb: "fiil",
  noun: "isim",
  adjective: "sıfat",
  adverb: "zarf",
  mwe: "ifade / öbek fiil",
};

const POLARITY_TR: Record<string, string> = {
  positive: "Olumlu yön",
  negative: "Olumsuz yön",
  neutral: "Nötr",
  contextual: "Bağlama bağlı",
};

export type PdfCoverStat = {
  value: string;
  label: string;
};

export type PdfCoverConfig = {
  /** Top-right edition badge, e.g. "ESSENTIAL SERIES / 01" */
  editionLabel: string;
  /** Uppercase exam/domain kicker above the hero number */
  kicker: string;
  /** Oversized serif hero number or mark, e.g. "100", "300", "1000" */
  heroNumber: string;
  /** Render trailing olive period after `heroNumber` (default true) */
  heroNumberDot?: boolean;
  /** Primary cover display title under the oversized number */
  title: string;
  /** Concise subtitle beneath the cover title */
  subtitle: string;
  /** Label overlaid on the bottom-left of the Semantic Resonance wave graphic */
  waveCaption: string;
  /** Three-column editorial metadata grid on the cover */
  stats: [PdfCoverStat, PdfCoverStat, PdfCoverStat];
  /** Plain-text running header on interior pages (right side; never HTML-encoded) */
  runningHeaderRight: string;
  /** Short human-readable collection label used in unit checkpoints */
  shortCollectionLabel: string;
};

export type PdfUnitMeta = {
  unitNumber: number;
  titleTr: string;
  focusTr: string;
  checkpointPromptTr: string;
};

export type RenderVocabularyGuideOptions = {
  manifest: CollectionManifest;
  entries: PublishableVocabEntry[];
  /** Optional watermark text rendered cleanly on cover, running header context, and attribution page. */
  previewWatermark?: string;
  generatedDate?: string;
  /** Optional overrides for cover presentation across Essential 100, Core 300, Academic 1000, or domain guides. */
  cover?: Partial<PdfCoverConfig>;
  /** Optional unit metadata map for non-Essential-100 collections. */
  unitMeta?: PdfUnitMeta[];
};

/**
 * Resolves configurable cover copy and metadata for Essential 100, Core 300, Academic 1000,
 * and domain-specific guides (Health/Natural/Social Sciences, Confusable Words, Collocations).
 */
export function resolveCoverConfig(
  manifest: CollectionManifest,
  entries: PublishableVocabEntry[],
  options?: {
    previewWatermark?: string;
    cover?: Partial<PdfCoverConfig>;
  },
): PdfCoverConfig {
  const id = manifest.collectionId.toLowerCase();
  const statusTag =
    manifest.editorialStatus === "approved" && !options?.previewWatermark ? "ONAYLI BASKI" : "İÇ ÖNİZLEME";

  const distinctUnits = new Set(entries.map((e) => e.unitNumber ?? 1)).size;
  const normalizedExamKicker = manifest.targetExam
    .replace(/\s*\/\s*/g, " · ")
    .replace(/\s*&\s*/g, " · ");

  let base: PdfCoverConfig;

  if (id === "essential-100" || id === "essential-preview" || id.startsWith("essential-100")) {
    base = {
      editionLabel: "ESSENTIAL SERIES / 01",
      kicker: "YDS · e-YDS · YÖKDİL",
      heroNumber: "100",
      heroNumberDot: true,
      title: "Akademik Kelime",
      subtitle: "10 tematik ünite. Ezberin ötesinde, bağlamdan anlam çıkarma.",
      waveCaption: "BAĞLAM / ANLAM / KULLANIM",
      stats: [
        { value: "100", label: "Hedef anlam" },
        { value: "10", label: "Öğrenme ünitesi" },
        { value: "5 dk.", label: "Günlük WordLab" },
      ],
      runningHeaderRight: `ESSENTIAL 100  /  ${statusTag}`,
      shortCollectionLabel: "Essential 100",
    };
  } else if (id === "core-300") {
    base = {
      editionLabel: "CORE SERIES / 02",
      kicker: "YDS · e-YDS · YÖKDİL",
      heroNumber: "300",
      heroNumberDot: true,
      title: "Çekirdek Kelime",
      subtitle: manifest.subtitle,
      waveCaption: "BAĞLAM / ANLAM / KULLANIM",
      stats: [
        { value: "300", label: "Hedef anlam" },
        { value: String(Math.max(distinctUnits, 1)), label: "Öğrenme ünitesi" },
        { value: "5 dk.", label: "Günlük WordLab" },
      ],
      runningHeaderRight: `CORE 300  /  ${statusTag}`,
      shortCollectionLabel: "Core 300",
    };
  } else if (id === "academic-1000") {
    base = {
      editionLabel: "ACADEMIC SERIES / 03",
      kicker: "YDS · e-YDS · YÖKDİL",
      heroNumber: "1000",
      heroNumberDot: true,
      title: "Akademik Envanter",
      subtitle: manifest.subtitle,
      waveCaption: "BAĞLAM / ANLAM / KULLANIM",
      stats: [
        { value: "1000", label: "Hedef anlam" },
        { value: String(Math.max(distinctUnits, 1)), label: "Öğrenme ünitesi" },
        { value: "5 dk.", label: "Günlük WordLab" },
      ],
      runningHeaderRight: `ACADEMIC 1000  /  ${statusTag}`,
      shortCollectionLabel: "Academic 1000",
    };
  } else {
    const domainLabels: Record<string, { edition: string; shortLabel: string }> = {
      health_sciences: { edition: "DOMAIN SERIES / SAĞLIK", shortLabel: "Sağlık Bilimleri" },
      natural_sciences: { edition: "DOMAIN SERIES / FEN", shortLabel: "Fen Bilimleri" },
      social_sciences: { edition: "DOMAIN SERIES / SOSYAL", shortLabel: "Sosyal Bilimler" },
      confusable_pairs: { edition: "SPECIAL SERIES / AYRIM", shortLabel: "Karıştırılan Kelimeler" },
      collocations_mwe: { edition: "SPECIAL SERIES / EŞDİZİM", shortLabel: "Akademik Eşdizimler" },
    };
    const meta = domainLabels[manifest.domain] ?? {
      edition: "OUTKLAS SERIES / REHBER",
      shortLabel: manifest.title.replace(/^Outklas\s+/i, ""),
    };
    const countVal = String(Math.max(manifest.selectedSenseIds.length, entries.length));
    const cleanTitle = manifest.title.replace(/^Outklas\s+/i, "");

    base = {
      editionLabel: meta.edition,
      kicker: normalizedExamKicker,
      heroNumber: countVal,
      heroNumberDot: true,
      title: cleanTitle,
      subtitle: manifest.subtitle,
      waveCaption: "BAĞLAM / ANLAM / KULLANIM",
      stats: [
        { value: countVal, label: "Hedef anlam" },
        { value: String(Math.max(distinctUnits, 1)), label: "Öğrenme ünitesi" },
        { value: "5 dk.", label: "Günlük WordLab" },
      ],
      runningHeaderRight: `${meta.shortLabel.toLocaleUpperCase("tr-TR")}  /  ${statusTag}`,
      shortCollectionLabel: meta.shortLabel,
    };
  }

  return {
    ...base,
    ...(options?.cover ?? {}),
    stats: options?.cover?.stats ?? base.stats,
  };
}

/**
 * Approved Outklas editorial A4 HTML/CSS print template for vocabulary guides.
 *
 * Design & print-safety guarantees:
 * - Preserves oversized serif hero cover ("100."), cream/black/olive/lime palette, minimal vector
 *   Semantic Resonance waves, Outklas logo, clean horizontal separators, distinct target vs. signal
 *   highlighting, and black/lime unit checkpoints.
 * - Configurable cover for Essential 100, Core 300, Academic 1000, and domain-specific guides.
 * - Flow-safe CSS paged media: zero fixed-height content containers, zero `overflow: hidden` clipping.
 * - Atomic `.unit-header` (`break-inside: avoid`) grouped inside `.unit-opening` with the first
 *   vocabulary entry; controlled `break-before: page` on `.unit-section`; `.unit-closing` pairs
 *   the last entry with `.unit-checkpoint` (when a unit has ≥ 2 entries) to prevent orphan checkpoints.
 * - Compact PDF presentation omits secondary collocation example sentences (retained in content bank)
 *   while preserving main academic example, Turkish translation, definitions, signals, collocations,
 *   and distinction notes.
 * - Plain CSS running headers with zero literal HTML entities (`&amp;`).
 */
export function renderVocabularyGuideHtml(options: RenderVocabularyGuideOptions): string {
  const { manifest, entries } = options;
  const generatedDate = options.generatedDate ?? new Date().toISOString().slice(0, 10);
  const cover = resolveCoverConfig(manifest, entries, {
    previewWatermark: options.previewWatermark,
    cover: options.cover,
  });

  const wordlabUrl = manifest.ctaDestination;
  const closingWordlabUrl = buildCampaignUrl("/kelime", {
    channel: manifest.campaign.channel,
    campaign: manifest.campaign.campaign,
    content: "closing_wordlab_cta",
  });
  const diagnosticUrl = buildCampaignUrl("/teshis", {
    channel: manifest.campaign.channel,
    campaign: manifest.campaign.campaign,
    content: "pdf_diagnostic_cta",
  });
  const wordlabQr = renderQrSvg(wordlabUrl, { sizePx: 100 });
  const closingWordlabQr = renderQrSvg(closingWordlabUrl, { sizePx: 88 });
  const diagnosticQr = renderQrSvg(diagnosticUrl, { sizePx: 88 });

  const outklasLogoSvg = `<svg aria-hidden="true" fill="none" height="26" viewBox="0 0 36 36" width="26" xmlns="http://www.w3.org/2000/svg"><rect fill="#14150f" height="36" rx="10" width="36"></rect><rect height="22" rx="5" stroke="#f4f3eb" stroke-width="2" width="22" x="7" y="7"></rect><path d="M13 23L23 13M23 13H15.5M23 13V20.5" stroke="#d7ff62" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4"></path></svg>`;

  const semanticWaveSvg = `<svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 700 160" xmlns="http://www.w3.org/2000/svg"><path d="M-10 42 C 95 -35, 174 155, 290 66 S 490 -20, 720 60" fill="none" opacity="0.24" stroke="#65831a" stroke-width="1.5"></path><path d="M-10 51 C 95 -22, 174 147, 290 70 S 490 -9, 720 69" fill="none" opacity="0.32" stroke="#65831a" stroke-width="1.5"></path><path d="M-10 60 C 95 -9, 174 139, 290 74 S 490 2, 720 78" fill="none" opacity="0.39" stroke="#65831a" stroke-width="1.5"></path><path d="M-10 69 C 95 4, 174 131, 290 78 S 490 13, 720 87" fill="none" opacity="0.46" stroke="#65831a" stroke-width="1.5"></path><path d="M-10 78 C 95 17, 174 123, 290 82 S 490 24, 720 96" fill="none" opacity="0.54" stroke="#65831a" stroke-width="1.5"></path><path d="M-10 87 C 95 30, 174 115, 290 86 S 490 35, 720 105" fill="none" opacity="0.61" stroke="#65831a" stroke-width="1.5"></path><path d="M-10 96 C 95 43, 174 107, 290 90 S 490 46, 720 114" fill="none" opacity="0.69" stroke="#65831a" stroke-width="1.5"></path><path d="M-10 105 C 95 56, 174 99, 290 94 S 490 57, 720 123" fill="none" opacity="0.77" stroke="#65831a" stroke-width="1.5"></path><path d="M-10 114 C 95 69, 174 91, 290 98 S 490 68, 720 132" fill="none" opacity="0.84" stroke="#65831a" stroke-width="1.5"></path></svg>`;

  // Group entries by thematic unit (falls back to single default unit if unitNumber unset)
  const unitGroups = new Map<number, PublishableVocabEntry[]>();
  for (const e of entries) {
    const u = e.unitNumber ?? 1;
    const list = unitGroups.get(u) ?? [];
    list.push(e);
    unitGroups.set(u, list);
  }
  const sortedUnitNums = [...unitGroups.keys()].sort((a, b) => a - b);
  const unitSpecMap = new Map<number, PdfUnitMeta>(
    (options.unitMeta ?? ESSENTIAL_100_UNITS).map((u) => [u.unitNumber, u]),
  );

  const renderVocabCard = (entry: PublishableVocabEntry, numIndex: number): string => {
    const highlighted = highlightExampleSentence(
      entry.academicExampleEn,
      entry.targetSurfaceForm ?? entry.lemma,
      entry.signals,
    );
    const signalsList = entry.signals
      .map(
        (s) =>
          `<div class="signal-item"><span class="signal-chip">${esc(s.role)}</span> <strong>“${esc(s.spanText)}”</strong> — ${esc(s.explanationTr)}</div>`,
      )
      .join("");
    // Compact PDF edition omits secondary collocation exampleEn sentences (retained in content bank)
    const collocationsHtml = entry.collocations
      .map(
        (c) =>
          `<div class="colloc-row"><strong>${esc(c.phrase)}</strong> <span class="muted">(${esc(c.meaningTr)})</span></div>`,
      )
      .join("");
    const confusableHtml = entry.confusableNote
      ? `<div class="confusable-box"><span class="label-sm">Ayrım Notu</span> · <strong>${esc(entry.lemma)} vs. ${esc(entry.confusableNote.term)}</strong>: ${esc(entry.confusableNote.distinctionTr)}</div>`
      : "";

    return `<article class="vocab-card">
<div class="card-head">
<div class="head-left">
<span class="num-pill">${String(numIndex).padStart(2, "0")}</span>
<h3 class="lemma">${esc(entry.lemma)}</h3>
<span class="pos-tag">${esc(POS_TR[entry.pos] ?? entry.pos)}</span>
</div>
<span class="pol-tag">${esc(POLARITY_TR[entry.polarity] ?? entry.polarity)}</span>
</div>
<div class="defs">
<p class="def-tr">${esc(entry.definitionTr)}</p>
<p class="def-en">${esc(entry.definitionEn)}</p>
</div>
<div class="resonance-box">
<div class="label-sm">Akademik Bağlam &amp; Anlamsal Rezonans</div>
<p class="example-sentence">${highlighted}</p>
${entry.academicExampleTr ? `<p class="example-tr">${esc(entry.academicExampleTr)}</p>` : ""}
<div class="signals-list">${signalsList}</div>
</div>
<div class="colloc-box">
<div class="label-sm">Doğal Eşdizimler <span lang="en">(Collocations)</span></div>
${collocationsHtml}
</div>
${confusableHtml}
</article>`;
  };

  let runningIndex = 0;
  const unitsHtml = sortedUnitNums
    .map((unitNum) => {
      const unitEntries = unitGroups.get(unitNum)!;
      const spec = unitSpecMap.get(unitNum);
      const unitTitle = unitEntries[0]?.unitTitleTr ?? spec?.titleTr ?? `Ünite ${unitNum}`;
      const unitFocus = spec?.focusTr ?? "Akademik metinlerde bağlamsal anlam ve eşdizim odaklı çalışma.";
      const checkpointPrompt =
        spec?.checkpointPromptTr ?? "Bu ünitedeki kelimeleri yeni bir bağlamda WordLab’de test et.";
      const unitCtaUrl = buildCampaignUrl("/kelime", {
        channel: manifest.campaign.channel,
        campaign: manifest.campaign.campaign,
        content: `unit_${String(unitNum).padStart(2, "0")}_checkpoint`,
      });

      const unitHeaderHtml = `<div class="unit-header">
<div class="label-sm">Tematik Öğrenme Ünitesi</div>
<h2 class="unit-title">${esc(unitTitle)}</h2>
<p class="unit-focus">${esc(unitFocus)}</p>
</div>`;

      // Honest collection + unit checkpoint: UTM parameter tracks PDF referral attribution only
      // and does not claim a dedicated unit-filtered workout route.
      // Use lang="en" for ASCII/English collection labels (e.g. "Essential 100") so CSS uppercase renders "ESSENTIAL" not "ESSENTİAL".
      const isAsciiCollectionLabel = /^[\x00-\x7F]+$/.test(cover.shortCollectionLabel);
      const collectionLabelHtml = isAsciiCollectionLabel
        ? `<span lang="en">${esc(cover.shortCollectionLabel)}</span>`
        : esc(cover.shortCollectionLabel);
      const checkpointHtml = `<aside class="unit-checkpoint">
<div class="checkpoint-body">
<div class="label-sm">${collectionLabelHtml} · Ünite ${unitNum} Kontrol Noktası</div>
<p class="checkpoint-text">${esc(checkpointPrompt)}</p>
</div>
<a class="cta-link" href="${esc(unitCtaUrl)}">WordLab’de Bağlam Pratiği →</a>
</aside>`;

      const renderedCards = unitEntries.map((entry) => {
        runningIndex += 1;
        return renderVocabCard(entry, runningIndex);
      });

      if (renderedCards.length === 1) {
        // Single-entry unit: keep header + entry + checkpoint together on one page
        return `<section class="unit-section">
<div class="unit-opening">${unitHeaderHtml}${renderedCards[0]}</div>
${checkpointHtml}
</section>`;
      }

      if (renderedCards.length === 2) {
        // Two-entry unit: keep header + first entry atomic, and second entry + checkpoint atomic
        return `<section class="unit-section">
<div class="unit-opening">${unitHeaderHtml}${renderedCards[0]}</div>
<div class="unit-closing">${renderedCards[1]}${checkpointHtml}</div>
</section>`;
      }

      // Multi-entry unit (e.g., 10 entries in full Essential 100):
      // - Entry 1 is bound to the unit header via `.unit-opening`
      // - Middle entries flow naturally (2 per A4 page)
      // - Last entry is bound to `.unit-checkpoint` via `.unit-closing` to prevent orphan checkpoints
      const firstCard = renderedCards[0];
      const middleCards = renderedCards.slice(1, -1).join("\n");
      const lastCard = renderedCards[renderedCards.length - 1];

      return `<section class="unit-section">
<div class="unit-opening">${unitHeaderHtml}${firstCard}</div>
${middleCards}
<div class="unit-closing">${lastCard}${checkpointHtml}</div>
</section>`;
    })
    .join("\n");

  const heroNumberClass = cover.heroNumber.length >= 4 ? "cover-number cover-number--wide" : "cover-number";
  const heroDotHtml = cover.heroNumberDot === false ? "" : "<span>.</span>";
  const docTitle = `${cover.kicker} için ${cover.heroNumber} ${cover.title} — Outklas WordLab`;

  const demoNoteHtml = options.previewWatermark
    ? `<div class="demo-note">${esc(options.previewWatermark)}</div>`
    : "";

  const watermarkAttrNotice = options.previewWatermark
    ? `<p class="attr-watermark"><strong>Önizleme Durumu:</strong> ${esc(options.previewWatermark)}</p>`
    : "";

  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(docTitle)}</title>
<style>
  @page {
    size: A4 portrait;
    margin: 12mm 14.5mm 13mm;
    background: #f6f4ed;
    @top-left {
      content: "outklas. WordLab";
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
      font-size: 8.8pt;
      font-weight: 700;
      color: #3f5c0a;
    }
    @top-right {
      content: "${escCssString(cover.runningHeaderRight)}";
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
      font-size: 8.3pt;
      color: #5c6056;
    }
    @bottom-left {
      content: "outklas.com/kelime · Her kelimeyi bilemezsin, ama çözmeyi öğrenebilirsin.";
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
      font-size: 8.3pt;
      color: #5c6056;
    }
    @bottom-right {
      content: "Sayfa " counter(page) " / " counter(pages);
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
      font-size: 8.8pt;
      font-weight: 600;
      color: #14150f;
    }
  }
  @page cover {
    margin: 13mm 15mm 14mm;
    @top-left { content: none; }
    @top-right { content: none; }
    @bottom-left {
      content: "© 2026 Outklas · outklas.com";
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
      font-size: 8pt;
      color: #5c6056;
    }
    @bottom-right {
      content: "Sayfa " counter(page) " / " counter(pages);
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
      font-size: 8.5pt;
      font-weight: 600;
      color: #14150f;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    font-family: "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
    background: #f6f4ed;
    color: #14150f;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .brand-inline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 800;
    font-size: 12pt;
    letter-spacing: -0.02em;
  }
  .dot { color: #3f5c0a; }
  .muted { color: #5c6056; }
  .label-sm {
    font-size: 8.4pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #3f5c0a;
    margin-bottom: 3px;
  }

  /* Cover Page */
  .cover-page {
    page: cover;
    min-height: 0;
    display: block;
    break-after: page;
    page-break-after: always;
  }
  .cover-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #d8d4c3;
    padding-bottom: 9px;
  }
  .edition {
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: #3f5c0a;
  }
  .cover-kicker {
    margin-top: 15mm;
    color: #3f5c0a;
    font-weight: 700;
    letter-spacing: 0.16em;
    font-size: 10pt;
  }
  .cover-number {
    font: 700 115pt/0.98 Georgia, "Noto Serif", "Times New Roman", serif;
    letter-spacing: -0.09em;
    margin: 1mm 0 0;
    color: #14150f;
  }
  .cover-number--wide {
    font-size: 88pt;
    letter-spacing: -0.065em;
  }
  .cover-number span { color: #6b8b20; }
  .cover-title {
    font-family: Georgia, "Noto Serif", "Times New Roman", serif;
    font-size: 36pt;
    line-height: 1.12;
    letter-spacing: -0.055em;
    margin: 0 0 3mm;
    color: #14150f;
  }
  .cover-subtitle {
    font-size: 13pt;
    line-height: 1.5;
    color: #4a4e45;
    max-width: 155mm;
    margin: 0;
  }
  .wave {
    height: 42mm;
    position: relative;
    margin: 6mm 0 1mm;
    border-bottom: 1px solid #c9c4b0;
  }
  .wave svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .wave span {
    position: absolute;
    bottom: 4px;
    left: 0;
    background: #f6f4ed;
    padding: 3px 8px 3px 0;
    font-size: 7.5pt;
    font-weight: 700;
    letter-spacing: 0.16em;
    color: #3f5c0a;
  }
  .cover-meta-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
    margin: 5mm 0 0;
    border-top: 1px solid #d5d0be;
    border-bottom: 1px solid #d5d0be;
  }
  .meta-card {
    border: 0;
    border-radius: 0;
    background: none;
    padding: 8px 13px;
    border-right: 1px solid #d5d0be;
  }
  .meta-card:first-child { padding-left: 0; }
  .meta-card:last-child { border-right: 0; }
  .meta-card .val {
    font: 700 22pt/1.1 Georgia, "Noto Serif", serif;
    color: #14150f;
  }
  .meta-card .label-sm {
    font-size: 8pt;
    margin: 5px 0 0;
  }
  .promise-box {
    margin-top: 6mm;
    background: #14150f;
    color: #f4f3eb;
    border-radius: 10px;
    padding: 14px 18px;
  }
  .promise-box .quote {
    font-family: Georgia, "Noto Serif", serif;
    font-size: 16pt;
    line-height: 1.3;
    color: #d7ff62;
    margin: 0;
  }
  .cover-cta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: none;
    border: 0;
    padding: 0;
    margin: 9px 0 0;
  }
  .cta-link {
    display: inline-block;
    margin-top: 6px;
    background: #d7ff62;
    color: #101408;
    font-weight: 700;
    font-size: 9.5pt;
    text-decoration: none;
    padding: 7px 14px;
    border-radius: 999px;
    white-space: nowrap;
  }
  .cover-small {
    color: #d7d8ce;
    font-size: 8pt;
    margin-top: 4px;
  }
  .qr-white {
    background: #ffffff;
    padding: 3px;
    line-height: 0;
    border-radius: 4px;
  }
  .qr-white svg {
    width: 108px;
    height: 108px;
    display: block;
  }
  .demo-note {
    font-size: 8pt;
    letter-spacing: 0.07em;
    color: #5c6056;
    margin-top: 5mm;
    text-align: center;
    font-weight: 700;
    text-transform: uppercase;
  }

  /* Flow-safe Thematic Units (zero fixed-height containers, zero clipped overflow) */
  .unit-section {
    break-before: page;
    page-break-before: always;
    margin: 0;
  }
  .unit-opening {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .unit-closing {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .unit-header {
    background: transparent;
    color: #14150f;
    border-radius: 0;
    padding: 0 0 7px;
    margin: 0 0 9px;
    border-bottom: 2px solid #779a28;
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
  }
  .unit-header .label-sm {
    color: #3f5c0a;
    font-size: 8.3pt;
    letter-spacing: 0.15em;
  }
  .unit-title {
    font-family: Georgia, "Noto Serif", serif;
    font-size: 19pt;
    line-height: 1.14;
    margin: 2px 0 4px;
    color: #14150f;
  }
  .unit-focus {
    margin: 0;
    font-size: 9.6pt;
    line-height: 1.32;
    color: #4f5449;
  }

  /* Compact Editorial Vocabulary Entry */
  .vocab-card {
    background: transparent;
    border: 0;
    border-bottom: 1px solid #d6d2c1;
    border-radius: 0;
    padding: 0 0 8px;
    margin: 0 0 9px;
    display: block;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }
  .head-left {
    display: flex;
    align-items: baseline;
    gap: 9px;
  }
  .num-pill {
    background: none;
    color: #3f5c0a;
    font-size: 10.4pt;
    font-weight: 800;
    padding: 0 3px 0 0;
    border-radius: 0;
  }
  .lemma {
    font-family: Georgia, "Noto Serif", serif;
    font-size: 22.5pt;
    letter-spacing: -0.035em;
    margin: 0;
    color: #14150f;
  }
  .pos-tag {
    font-size: 8.5pt;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: #3f5c0a;
    font-weight: 700;
  }
  .pol-tag {
    font-size: 8.9pt;
    background: #f3f2eb;
    border: 1px solid #ddd9c8;
    padding: 2px 9px;
    border-radius: 999px;
    color: #4f5449;
    white-space: nowrap;
  }
  .defs { margin-bottom: 5px; }
  .defs p { margin: 0; }
  .def-tr { font-size: 11.4pt; font-weight: 700; color: #14150f; }
  .def-en { font-size: 9.8pt; color: #52564c; margin-top: 2px; }
  .resonance-box {
    background: #fffcf7;
    border: 1px solid #dedbce;
    border-radius: 8px;
    padding: 7px 10px;
    margin-bottom: 6px;
  }
  .resonance-box .label-sm {
    font-size: 8.3pt;
    margin-bottom: 3px;
  }
  .example-sentence {
    font-family: Georgia, "Noto Serif", serif;
    font-size: 11.3pt;
    line-height: 1.4;
    margin: 2px 0 4px;
    color: #14150f;
  }
  .example-tr {
    font-size: 9.8pt;
    line-height: 1.36;
    color: #383c33;
    margin: 0 0 5px;
    padding-left: 8px;
    border-left: 2px solid #d5d0be;
  }
  /* Distinct highlighting: target word (black pill + lime) vs contextual clue (olive underline) */
  .target-pill {
    background: #14150f;
    color: #d7ff62;
    padding: 1px 6px;
    border-radius: 5px;
    font-weight: 700;
    font-family: "Inter", "Segoe UI", Arial, sans-serif;
    font-size: 10.6pt;
  }
  .sig-highlight {
    background: #e9f2c9;
    border-bottom: 1.8px solid #3f5c0a;
    padding: 0 3px;
    border-radius: 3px;
    font-weight: 600;
  }
  .signals-list {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .signal-item {
    font-size: 9.5pt;
    line-height: 1.34;
    color: #2b2f27;
  }
  .signal-chip {
    display: inline-block;
    background: #fffcf7;
    border: 1px solid #c9c4b0;
    border-radius: 4px;
    padding: 1px 6px;
    font-size: 8.1pt;
    font-weight: 700;
    color: #3f5c0a;
  }
  .colloc-box {
    display: block;
    margin-bottom: 5px;
  }
  .colloc-box .label-sm {
    margin-bottom: 2px;
    font-size: 8.3pt;
  }
  .colloc-row {
    font-size: 9.9pt;
    line-height: 1.34;
    margin: 1px 0;
  }
  .confusable-box {
    background: #edf0df;
    border-left: 2px solid #6b8b20;
    padding: 5px 8px;
    border-radius: 0;
    font-size: 9.5pt;
    line-height: 1.35;
  }
  .confusable-box .label-sm { font-size: 8.2pt; }

  /* Unit Checkpoint (Black/Lime editorial CTA) */
  .unit-checkpoint {
    background: #14150f;
    color: #f6f4ed;
    border: 0;
    border-radius: 8px;
    padding: 8px 11px;
    margin: 7px 0 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .checkpoint-body { flex: 1 1 auto; }
  .unit-checkpoint .label-sm {
    color: #d7ff62;
    font-size: 8.3pt;
  }
  .checkpoint-text {
    margin: 2px 0 0;
    font-size: 9.5pt;
    line-height: 1.32;
    color: #f6f4ed;
  }
  .unit-checkpoint .cta-link {
    margin-top: 0;
    font-size: 8.6pt;
    padding: 6px 10px;
    white-space: normal;
    text-align: center;
    flex: 0 0 32%;
  }

  /* Attribution & Interactive Handoff Page */
  .attribution-page {
    break-before: page;
    page-break-before: always;
  }
  .attr-heading {
    font-family: Georgia, "Noto Serif", serif;
    font-size: 20pt;
    margin: 6px 0 4px;
    color: #14150f;
  }
  .attr-lead {
    font-size: 10pt;
    margin: 0;
  }
  .qr-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-top: 12px;
  }
  .qr-card {
    background: #fffcf7;
    border: 1px solid #d5d0be;
    border-radius: 8px;
    padding: 12px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .qr-card a {
    color: #3f5c0a;
    font-weight: 700;
    font-size: 9.5pt;
    word-break: break-all;
  }
  .attr-box {
    background: none;
    border: 1px solid #d5d0be;
    border-radius: 8px;
    padding: 16px 18px;
    margin-top: 12px;
    font-size: 10pt;
    line-height: 1.56;
  }
  .attr-box h3 {
    font-family: Georgia, "Noto Serif", serif;
    font-size: 14pt;
    margin: 0 0 8px;
  }
  .attr-box p { margin: 0 0 8px; }
  .attr-watermark {
    color: #3f5c0a;
    font-size: 8.8pt;
  }
</style>
</head>
<body>
<section class="cover-page">
  <div class="cover-top">
    <div class="brand-inline">${outklasLogoSvg}<span>outklas<span class="dot">.</span></span></div>
    <span class="edition">${esc(cover.editionLabel)}</span>
  </div>
  <div class="cover-kicker">${esc(cover.kicker)}</div>
  <div class="${heroNumberClass}">${esc(cover.heroNumber)}${heroDotHtml}</div>
  <h1 class="cover-title">${esc(cover.title)}</h1>
  <p class="cover-subtitle">${esc(cover.subtitle)}</p>
  <div class="wave">${semanticWaveSvg}<span>${esc(cover.waveCaption)}</span></div>
  <div class="cover-meta-grid">
    ${cover.stats
      .map(
        (s) =>
          `<div class="meta-card"><div class="val">${esc(s.value)}</div><div class="label-sm">${esc(s.label)}</div></div>`,
      )
      .join("")}
  </div>
  <div class="promise-box">
    <p class="quote">Her kelimeyi bilemezsin.<br />Ama bilmediğin kelimeyi çözmeyi öğrenebilirsin.</p>
    <div class="cover-cta">
      <div>
        <a class="cta-link" href="${esc(wordlabUrl)}">WordLab’i keşfet →</a>
        <div class="cover-small">outklas.com/kelime</div>
      </div>
      <div class="qr-white">${wordlabQr}</div>
    </div>
  </div>
  ${demoNoteHtml}
</section>

${unitsHtml}

<section class="attribution-page">
  <h2 class="attr-heading">Etkileşimli Çalışmaya Geç</h2>
  <p class="muted attr-lead">PDF rehber kavramları tanıtır; kalıcı öğrenme için aktif hatırlama ve görülmemiş bağlam transferi gerekir.</p>
  <div class="qr-row">
    <div class="qr-card">
      <div>${closingWordlabQr}</div>
      <div>
        <div class="label-sm">WordLab Antrenmanı</div>
        <div style="font-size:9.8pt;margin-bottom:4px;">Kişisel tekrar takvimi ve Cümle Röntgeni ile çalış.</div>
        <a href="${esc(closingWordlabUrl)}">outklas.com/kelime →</a>
      </div>
    </div>
    <div class="qr-card">
      <div>${diagnosticQr}</div>
      <div>
        <div class="label-sm">Ücretsiz Seviye Teşhisi</div>
        <div style="font-size:9.8pt;margin-bottom:4px;">${brand.diagnosticQuestions} soruluk testle eksik bölümlerini ve puan aralığını yaklaşık ${brand.diagnosticMinutes} dakikada ölç.</div>
        <a href="${esc(diagnosticUrl)}">outklas.com/teshis →</a>
      </div>
    </div>
  </div>
  <div class="attr-box">
    <h3>Yayın Bilgileri ve Lisans Bildirimi</h3>
    <p><strong>Koleksiyon:</strong> ${esc(manifest.collectionId)} · <strong>Sürüm:</strong> ${esc(manifest.version)} · <strong>Tarih:</strong> ${esc(generatedDate)}</p>
    ${watermarkAttrNotice}
    ${
      manifest.attributionRequirements.includeWordNetCcBy4
        ? `<p><strong>Open English WordNet (CC BY 4.0):</strong> ${esc(manifest.attributionRequirements.wordnetNotice)} <a href="https://creativecommons.org/licenses/by/4.0/">creativecommons.org/licenses/by/4.0/</a></p>
    <p><strong>Değişiklik Bildirimi:</strong> ${esc(manifest.attributionRequirements.modificationDisclosure)}</p>`
        : ""
    }
    <p><strong>Sınav Bağımsızlık Bildirimi:</strong> ${esc(manifest.attributionRequirements.osymDisclaimer)}</p>
    <p class="muted" style="font-size:8.6pt;margin-top:10px;">Not: Bu yayında yalnızca kamuya açık öğretim bağlamları kullanılır; öğrencilerin ustalık ölçümüne ayrılmış transfer soruları ve yayınlanmamış değerlendirme maddeleri dışarıda bırakılır. Kontrol noktası bağlantıları genel WordLab uygulamasına yönlendirir; UTM parametreleri yalnızca PDF kaynak ölçümü içindir.</p>
  </div>
</section>
</body>
</html>`;
}
