import type { ResonanceSignal, ResonanceSignalType } from "./schema";

export type ResolvedSignalSpan = {
  id: string;
  type: ResonanceSignalType;
  spanText: string;
  start: number;
  end: number;
  role: string;
  explanationTr: string;
  hintLevel: number;
};

export type SpanResolutionIssue = {
  signalId: string;
  spanText: string;
  reason: "not_found" | "ambiguous_multiple_matches" | "invalid_occurrence";
  matchCount: number;
};

export type SpanResolutionResult = {
  ok: boolean;
  resolved: ResolvedSignalSpan[];
  issues: SpanResolutionIssue[];
};

export const SIGNAL_LABELS_TR: Record<ResonanceSignalType, string> = {
  discourse_relation: "Söylem İlişkisi",
  semantic_polarity: "Anlam Yönü",
  collocation: "Eşdizim (Collocation)",
  semantic_role: "Anlam Rolü",
  syntactic_constraint: "Sözdizimi Kısıtı",
  selectional_constraint: "Seçim Kısıtı",
  contextual_meaning_evidence: "Bağlamsal Kanıt",
};

/**
 * Finds all exact case-sensitive occurrences of `needle` in `haystack`.
 * Falls back to case-insensitive ONLY if zero exact case-sensitive matches exist
 * (and still rejects ambiguity if multiple matches exist without explicit `occurrence`).
 */
export function findSpanOffsets(haystack: string, needle: string): number[] {
  if (!needle) return [];
  const exact: number[] = [];
  let idx = haystack.indexOf(needle);
  while (idx !== -1) {
    exact.push(idx);
    idx = haystack.indexOf(needle, idx + 1);
  }
  if (exact.length > 0) return exact;

  const lowerHay = haystack.toLowerCase();
  const lowerNeedle = needle.toLowerCase();
  const ci: number[] = [];
  let ciIdx = lowerHay.indexOf(lowerNeedle);
  while (ciIdx !== -1) {
    ci.push(ciIdx);
    ciIdx = lowerHay.indexOf(lowerNeedle, ciIdx + 1);
  }
  return ci;
}

/**
 * Deterministically resolves character offsets for every ResonanceSignal against the canonical sentence.
 * Rejects unresolved spans (0 matches) and ambiguous spans (>1 match without explicit `occurrence`).
 */
export function resolveSignalSpans(sentence: string, signals: ResonanceSignal[]): SpanResolutionResult {
  const resolved: ResolvedSignalSpan[] = [];
  const issues: SpanResolutionIssue[] = [];

  for (const signal of signals) {
    const matches = findSpanOffsets(sentence, signal.spanText);
    if (matches.length === 0) {
      issues.push({
        signalId: signal.id,
        spanText: signal.spanText,
        reason: "not_found",
        matchCount: 0,
      });
      continue;
    }

    if (matches.length > 1 && (signal.occurrence === undefined || signal.occurrence === null)) {
      issues.push({
        signalId: signal.id,
        spanText: signal.spanText,
        reason: "ambiguous_multiple_matches",
        matchCount: matches.length,
      });
      continue;
    }

    const index = signal.occurrence ?? 0;
    if (index < 0 || index >= matches.length) {
      issues.push({
        signalId: signal.id,
        spanText: signal.spanText,
        reason: "invalid_occurrence",
        matchCount: matches.length,
      });
      continue;
    }

    const start = matches[index];
    const end = start + signal.spanText.length;
    resolved.push({
      id: signal.id,
      type: signal.type,
      spanText: sentence.slice(start, end),
      start,
      end,
      role: signal.role,
      explanationTr: signal.explanationTr,
      hintLevel: signal.hintLevel,
    });
  }

  resolved.sort((a, b) => a.start - b.start || a.end - b.end);

  return {
    ok: issues.length === 0,
    resolved,
    issues,
  };
}

export type SentenceSegment = {
  text: string;
  start: number;
  end: number;
  signal: ResolvedSignalSpan | null;
  isBlank: boolean;
  isHighlightedTarget: boolean;
};

/**
 * Splits a sentence into non-overlapping visual segments for CSS/SVG Semantic Resonance rendering.
 * Only includes signals whose `hintLevel <= visibleHintLevel` (or all when `revealAll` is true).
 */
export function buildSentenceSegments(
  sentence: string,
  resolvedSpans: ResolvedSignalSpan[],
  options: {
    visibleHintLevel: 0 | 1 | 2 | 3;
    revealAll?: boolean;
    highlightedSpan?: string;
  },
): SentenceSegment[] {
  const activeSignals = resolvedSpans.filter(
    (s) => options.revealAll || s.hintLevel <= options.visibleHintLevel,
  );

  // Build non-overlapping intervals (first-come by start offset wins on overlap)
  type Mark = { start: number; end: number; signal: ResolvedSignalSpan | null; isBlank: boolean; isTarget: boolean };
  const marks: Mark[] = [];

  const blankIdx = sentence.indexOf("_____");
  if (blankIdx >= 0) {
    marks.push({ start: blankIdx, end: blankIdx + 5, signal: null, isBlank: true, isTarget: false });
  }

  if (options.highlightedSpan) {
    const targetMatches = findSpanOffsets(sentence, options.highlightedSpan);
    if (targetMatches.length >= 1) {
      const start = targetMatches[0];
      marks.push({ start, end: start + options.highlightedSpan.length, signal: null, isBlank: false, isTarget: true });
    }
  }

  for (const sig of activeSignals) {
    const overlaps = marks.some((m) => !(sig.end <= m.start || sig.start >= m.end));
    if (!overlaps) {
      marks.push({ start: sig.start, end: sig.end, signal: sig, isBlank: false, isTarget: false });
    }
  }

  marks.sort((a, b) => a.start - b.start);

  const segments: SentenceSegment[] = [];
  let cursor = 0;
  for (const m of marks) {
    if (m.start > cursor) {
      segments.push({
        text: sentence.slice(cursor, m.start),
        start: cursor,
        end: m.start,
        signal: null,
        isBlank: false,
        isHighlightedTarget: false,
      });
    }
    segments.push({
      text: sentence.slice(m.start, m.end),
      start: m.start,
      end: m.end,
      signal: m.signal,
      isBlank: m.isBlank,
      isHighlightedTarget: m.isTarget,
    });
    cursor = m.end;
  }
  if (cursor < sentence.length) {
    segments.push({
      text: sentence.slice(cursor),
      start: cursor,
      end: sentence.length,
      signal: null,
      isBlank: false,
      isHighlightedTarget: false,
    });
  }
  return segments;
}
