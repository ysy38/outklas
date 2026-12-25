/** YDS / YÖKDİL / e-YDS / e-YÖKDİL: only correct answers count. Not the YDT net. */

export const YDS_QUESTIONS = 80;

export type YdsLevel = "A" | "B" | "C" | "D" | "E";

export const ydsLevels: readonly { id: YdsLevel; min: number; correct: number; range: string }[] = [
  { id: "A", min: 90, correct: 72, range: "90–100" },
  { id: "B", min: 80, correct: 64, range: "80–89" },
  { id: "C", min: 70, correct: 56, range: "70–79" },
  { id: "D", min: 60, correct: 48, range: "60–69" },
  { id: "E", min: 50, correct: 40, range: "50–59" },
];

export function ydsPoints(correct: number, valid = YDS_QUESTIONS): number {
  if (valid <= 0) return 0;
  const counted = Math.max(0, Math.min(valid, Math.floor(correct)));
  return Math.round((counted * 10000) / valid) / 100;
}

export function ydsLevel(score: number): YdsLevel | null {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  if (score >= 50) return "E";
  return null;
}

/** Smallest correct-count that reaches `minScore` when `valid` questions remain. */
export function correctsForScore(minScore: number, valid = YDS_QUESTIONS): number {
  if (valid <= 0) return 0;
  return Math.ceil((minScore * valid) / 100 - 1e-9);
}

export function nextYdsLevel(correct: number, valid = YDS_QUESTIONS): { id: YdsLevel; score: number; need: number } | null {
  const score = ydsPoints(correct, valid);
  const next = [...ydsLevels].reverse().find((level) => score < level.min);
  if (!next) return null;
  const target = correctsForScore(next.min, valid);
  return { id: next.id, score: next.min, need: Math.max(0, target - Math.floor(correct)) };
}

export function scoreTable(from = 40, to = YDS_QUESTIONS, valid = YDS_QUESTIONS) {
  return Array.from({ length: to - from + 1 }, (_, index) => {
    const correct = from + index;
    const score = ydsPoints(correct, valid);
    return { correct, score, level: ydsLevel(score) };
  });
}

export type TargetBenchmark = {
  score: number;
  correct: number;
  maxWrong: number;
  level: YdsLevel;
  cefr: string;
  toeflIbt: number | null;
  usage: string;
};

export const targetBenchmarks: readonly TargetBenchmark[] = [
  {
    score: 50,
    correct: 40,
    maxWrong: 40,
    level: "E",
    cefr: "B1 başlangıcı",
    toeflIbt: null,
    usage: "TUS yabancı dil tabanı ve bazı yüksek lisans programları",
  },
  {
    score: 55,
    correct: 44,
    maxWrong: 36,
    level: "E",
    cefr: "B1",
    toeflIbt: 66,
    usage: "YÖK doktora ve doçentlik başvurularında asgari taban puan",
  },
  {
    score: 65,
    correct: 52,
    maxWrong: 28,
    level: "D",
    cefr: "B1–B2",
    toeflIbt: 78,
    usage: "Birçok yüksek lisans, doktora ve araştırma görevliliği barajı",
  },
  {
    score: 70,
    correct: 56,
    maxWrong: 24,
    level: "C",
    cefr: "B2",
    toeflIbt: 84,
    usage: "En sık hedeflenen puan; C düzeyi dil tazminatı ve akademik başvurular",
  },
  {
    score: 80,
    correct: 64,
    maxWrong: 16,
    level: "B",
    cefr: "B2–C1",
    toeflIbt: 96,
    usage: "B düzeyi dil tazminatı ve rekabetçi doktora/kurum kadroları",
  },
  {
    score: 90,
    correct: 72,
    maxWrong: 8,
    level: "A",
    cefr: "C1",
    toeflIbt: 108,
    usage: "A düzeyi en üst dil tazminatı ve ileri akademik yeterlilik",
  },
];

export const toeflEquivalency: readonly { yds: number; toeflIbt: number }[] = [
  { yds: 55, toeflIbt: 66 },
  { yds: 60, toeflIbt: 72 },
  { yds: 65, toeflIbt: 78 },
  { yds: 70, toeflIbt: 84 },
  { yds: 75, toeflIbt: 90 },
  { yds: 80, toeflIbt: 96 },
  { yds: 85, toeflIbt: 102 },
  { yds: 90, toeflIbt: 108 },
  { yds: 95, toeflIbt: 114 },
  { yds: 100, toeflIbt: 120 },
];

/** ÖSYM linear YDS → TOEFL iBT mapping (only defined for scores >= 55). */
export function toeflForYds(score: number): number | null {
  if (score < 55) return null;
  return Math.min(120, Math.round(score * 1.2));
}
