export type ExamFamily = "yds" | "eyds" | "yokdil" | "eyokdil";

export type Sitting = {
  id: string;
  family: ExamFamily;
  name: string;
  date: string;
  detail: string;
  applyFrom?: string;
  applyUntil?: string;
  lateApply?: string;
  resultDate?: string;
};

/** ÖSYM 2027 sınav takvimi, osym.gov.tr. Gelecek oturumlar ve her ailedeki son tarih. */
export const sittings: Sitting[] = [
  {
    id: "eyds-2027-1",
    family: "eyds",
    name: "e-YDS 2027/1",
    date: "2027-01-16",
    detail: "İngilizce · e-Sınav merkezleri (kontenjanlı)",
    applyFrom: "2027-01-04",
    applyUntil: "2027-01-07",
    resultDate: "2027-01-16",
  },
  {
    id: "eyds-2027-2",
    family: "eyds",
    name: "e-YDS 2027/2",
    date: "2027-02-06",
    detail: "İngilizce · e-Sınav merkezleri (kontenjanlı)",
    applyFrom: "2027-01-20",
    applyUntil: "2027-01-28",
    resultDate: "2027-02-06",
  },
  {
    id: "yokdil-2027-1",
    family: "yokdil",
    name: "YÖKDİL 2027/1",
    date: "2027-02-28",
    detail: "Fen, Sağlık, Sosyal · Saat 10.15",
    applyFrom: "2027-01-12",
    applyUntil: "2027-01-20",
    lateApply: "2027-01-28",
    resultDate: "2027-03-26",
  },
  {
    id: "yds-2027-1",
    family: "yds",
    name: "YDS 2027/1",
    date: "2027-03-28",
    detail: "İlkbahar dönemi · Saat 10.15",
    applyFrom: "2027-02-03",
    applyUntil: "2027-02-11",
    lateApply: "2027-02-18",
    resultDate: "2027-04-21",
  },
  {
    id: "eyds-2027-4",
    family: "eyds",
    name: "e-YDS 2027/4",
    date: "2027-04-24",
    detail: "İngilizce · e-Sınav merkezleri (kontenjanlı)",
    applyFrom: "2027-04-07",
    applyUntil: "2027-04-14",
    resultDate: "2027-04-24",
  },
  {
    id: "eyokdil-2027-1",
    family: "eyokdil",
    name: "e-YÖKDİL 2027/1",
    date: "2027-05-29",
    detail: "İngilizce · Sosyal Bilimler",
    applyFrom: "2027-05-04",
    applyUntil: "2027-05-12",
    resultDate: "2027-05-29",
  },
  {
    id: "eyokdil-2027-2",
    family: "eyokdil",
    name: "e-YÖKDİL 2027/2",
    date: "2027-05-30",
    detail: "İngilizce · Sağlık Bilimleri",
    applyFrom: "2027-05-04",
    applyUntil: "2027-05-12",
    resultDate: "2027-05-30",
  },
  {
    id: "eyokdil-2027-3",
    family: "eyokdil",
    name: "e-YÖKDİL 2027/3",
    date: "2027-06-05",
    detail: "İngilizce · Fen Bilimleri",
    applyFrom: "2027-05-04",
    applyUntil: "2027-05-27",
    resultDate: "2027-06-05",
  },
  {
    id: "eyds-2027-6",
    family: "eyds",
    name: "e-YDS 2027/6",
    date: "2027-06-26",
    detail: "İngilizce · e-Sınav merkezleri (kontenjanlı)",
    applyFrom: "2027-06-09",
    applyUntil: "2027-06-17",
    resultDate: "2027-06-26",
  },
  {
    id: "yokdil-2027-2",
    family: "yokdil",
    name: "YÖKDİL 2027/2",
    date: "2027-07-25",
    detail: "Fen, Sağlık, Sosyal · Saat 10.15",
    applyFrom: "2027-06-08",
    applyUntil: "2027-06-16",
    lateApply: "2027-06-23",
    resultDate: "2027-08-13",
  },
  {
    id: "eyds-2027-10",
    family: "eyds",
    name: "e-YDS 2027/10",
    date: "2027-09-25",
    detail: "İngilizce · e-Sınav merkezleri (kontenjanlı)",
    applyFrom: "2027-09-08",
    applyUntil: "2027-09-16",
    resultDate: "2027-09-25",
  },
  {
    id: "yds-2027-2",
    family: "yds",
    name: "YDS 2027/2",
    date: "2027-11-21",
    detail: "Sonbahar dönemi · Saat 10.15",
    applyFrom: "2027-10-05",
    applyUntil: "2027-10-13",
    lateApply: "2027-10-20",
    resultDate: "2027-12-10",
  },
  {
    id: "eyds-2027-12",
    family: "eyds",
    name: "e-YDS 2027/12",
    date: "2027-12-18",
    detail: "İngilizce · e-Sınav merkezleri (kontenjanlı)",
    applyFrom: "2027-12-01",
    applyUntil: "2027-12-09",
    resultDate: "2027-12-18",
  },
];

export function istanbulDay(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function daysUntil(day: string, now = new Date()): number {
  const [year, month, date] = istanbulDay(now).split("-").map(Number);
  const [examYear, examMonth, examDate] = day.split("-").map(Number);
  const today = Date.UTC(year, month - 1, date);
  const exam = Date.UTC(examYear, examMonth - 1, examDate);
  return Math.round((exam - today) / 86_400_000);
}

export function formatDay(day: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${day}T00:00:00Z`));
}

export function countdownText(days: number): string {
  if (days < 0) return "geçti";
  if (days === 0) return "bugün";
  if (days === 1) return "yarın";
  return `${days} gün kaldı`;
}

export function upcomingSittings(now = new Date()) {
  return sittings
    .map((sitting) => ({ ...sitting, days: daysUntil(sitting.date, now) }))
    .filter((sitting) => sitting.days >= 0)
    .sort((a, b) => a.days - b.days);
}

export function nextSittingByFamily(now = new Date()): { family: ExamFamily; sitting: (Sitting & { days: number }) | null }[] {
  const upcoming = upcomingSittings(now);
  const families: ExamFamily[] = ["yds", "eyds", "yokdil", "eyokdil"];
  return families.map((family) => ({
    family,
    sitting: upcoming.find((row) => row.family === family) ?? null,
  }));
}

export function sittingsForFamilies(families: ExamFamily[], now = new Date()): (Sitting & { days: number })[] {
  const wanted = new Set(families);
  return sittings
    .filter((sitting) => wanted.has(sitting.family))
    .map((sitting) => ({ ...sitting, days: daysUntil(sitting.date, now) }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function finishedFamilies(now = new Date()): { family: ExamFamily; sitting: Sitting }[] {
  const open = new Set(upcomingSittings(now).map((sitting) => sitting.family));
  const families: ExamFamily[] = ["yds", "eyds", "yokdil", "eyokdil"];
  return families
    .filter((family) => !open.has(family))
    .map((family) => {
      const sitting = sittings
        .filter((row) => row.family === family)
        .sort((a, b) => b.date.localeCompare(a.date))[0];
      return { family, sitting };
    });
}
