import type { MasteryState, UserSenseMastery } from "./learning";

export type SessionExerciseCandidate = {
  senseId: string;
  exerciseId: string;
  kind: "context_hunt" | "word_detective" | "transfer" | "active_recall";
  priorityScore: number;
};

export type PlannedSessionSlot = {
  position: number;
  senseId: string;
  exerciseId: string;
  kind: "context_hunt" | "word_detective" | "transfer" | "active_recall";
  bucket: "new" | "due_review" | "transfer" | "revenge";
  isUnseenContext: boolean;
  coverageNote?: string;
};

export type PlannedSession = {
  mode: "daily" | "revenge";
  targetSize: number;
  slots: PlannedSessionSlot[];
  composition: {
    newCount: number;
    dueReviewCount: number;
    transferCount: number;
    revengeCount: number;
  };
  coverageLimitations: string[];
};

export type DailySessionInput = {
  now: Date;
  targetSize?: number;
  /** All published exercises grouped or flat. */
  pool: SessionExerciseCandidate[];
  masteryBySense: Map<string, UserSenseMastery>;
};

function isDue(mastery: UserSenseMastery, now: Date): boolean {
  return new Date(mastery.dueAt).getTime() <= now.getTime();
}

function pickExerciseForSense(
  exercises: SessionExerciseCandidate[],
  preferredKinds: SessionExerciseCandidate["kind"][],
  seenIds: Set<string>,
  excludeIds: Set<string>,
): { chosen: SessionExerciseCandidate; isUnseen: boolean } | null {
  // Stay inside the requested kinds. A public word_detective example must never fill a transfer slot.
  for (const kind of preferredKinds) {
    const unseen = exercises.find((e) => e.kind === kind && !seenIds.has(e.exerciseId) && !excludeIds.has(e.exerciseId));
    if (unseen) return { chosen: unseen, isUnseen: true };
  }
  for (const kind of preferredKinds) {
    const seen = exercises.find((e) => e.kind === kind && !excludeIds.has(e.exerciseId));
    if (seen) return { chosen: seen, isUnseen: false };
  }
  return null;
}

/**
 * Builds the default 7-exercise daily workout:
 * Target composition: 3 due reviews, 3 new encounters, 1 unseen transfer challenge.
 * Dynamically prioritizes due reviews over new vocabulary, handles first-day users,
 * empty review queues, and exhausted unseen pools without mislabeling seen contexts as unseen.
 */
export function buildDailySession(input: DailySessionInput): PlannedSession {
  const targetSize = input.targetSize ?? 7;
  const bySense = new Map<string, SessionExerciseCandidate[]>();
  for (const ex of input.pool) {
    const list = bySense.get(ex.senseId) ?? [];
    list.push(ex);
    bySense.set(ex.senseId, list);
  }

  const allSenseIds = [...bySense.keys()].sort((a, b) => {
    const pa = bySense.get(a)?.[0]?.priorityScore ?? 0;
    const pb = bySense.get(b)?.[0]?.priorityScore ?? 0;
    return pb - pa || a.localeCompare(b);
  });

  const dueSenses: string[] = [];
  const transferEligibleSenses: string[] = [];
  const newSenses: string[] = [];
  const nonDueActiveSenses: string[] = [];

  for (const senseId of allSenseIds) {
    const m = input.masteryBySense.get(senseId);
    if (!m || m.state === "NEW") {
      newSenses.push(senseId);
      continue;
    }
    if (isDue(m, input.now)) {
      dueSenses.push(senseId);
    } else {
      nonDueActiveSenses.push(senseId);
    }
    if (m.state === "LEARNING" || m.state === "RETAINED") {
      transferEligibleSenses.push(senseId);
    }
  }

  // Sort due senses: unresolved mistakes & earliest due first
  dueSenses.sort((a, b) => {
    const ma = input.masteryBySense.get(a)!;
    const mb = input.masteryBySense.get(b)!;
    if (ma.unresolvedMistake !== mb.unresolvedMistake) return ma.unresolvedMistake ? -1 : 1;
    return new Date(ma.dueAt).getTime() - new Date(mb.dueAt).getTime();
  });

  const slots: PlannedSessionSlot[] = [];
  const usedSenses = new Set<string>();
  const usedExercises = new Set<string>();
  const coverageLimitations: string[] = [];

  const addSlot = (
    senseId: string,
    bucket: PlannedSessionSlot["bucket"],
    preferredKinds: SessionExerciseCandidate["kind"][],
  ): boolean => {
    if (slots.length >= targetSize) return false;
    const exercises = bySense.get(senseId) ?? [];
    const m = input.masteryBySense.get(senseId);
    const seen = new Set(m?.seenExerciseIds ?? []);
    const picked = pickExerciseForSense(exercises, preferredKinds, seen, usedExercises);
    if (!picked) return false;

    const effectiveBucket =
      bucket === "transfer" && !picked.isUnseen ? "due_review" : bucket;
    const coverageNote =
      !picked.isUnseen
        ? `Bu anlam (${senseId}) için görülmemiş yeni bağlam havuzu tükendi; mevcut bağlam tekrar olarak sunuldu.`
        : undefined;
    if (coverageNote) coverageLimitations.push(coverageNote);

    slots.push({
      position: slots.length,
      senseId,
      exerciseId: picked.chosen.exerciseId,
      kind: picked.chosen.kind,
      bucket: effectiveBucket,
      isUnseenContext: picked.isUnseen,
      ...(coverageNote ? { coverageNote } : {}),
    });
    usedSenses.add(senseId);
    usedExercises.add(picked.chosen.exerciseId);
    return true;
  };

  // Step 1: Reserve 1 Transfer challenge (for a LEARNING/RETAINED sense with unseen transfer context)
  const transferQuota = targetSize >= 5 ? 1 : 0;
  let transferAdded = 0;
  for (const senseId of [...dueSenses, ...transferEligibleSenses]) {
    if (transferAdded >= transferQuota) break;
    if (usedSenses.has(senseId)) continue;
    const m = input.masteryBySense.get(senseId);
    const seen = new Set(m?.seenExerciseIds ?? []);
    const hasUnseenTransfer = (bySense.get(senseId) ?? []).some(
      (e) => e.kind === "transfer" && !seen.has(e.exerciseId),
    );
    if (hasUnseenTransfer && addSlot(senseId, "transfer", ["transfer"])) {
      transferAdded += 1;
    }
  }

  // Step 2: Prioritize due reviews (up to 3 normally, or more if review backlog is heavy and few new needed)
  const maxDueTarget = dueSenses.length >= 5 ? Math.min(targetSize - transferAdded, 5) : Math.min(3, targetSize - transferAdded);
  let dueAdded = 0;
  for (const senseId of dueSenses) {
    if (dueAdded >= maxDueTarget || slots.length >= targetSize) break;
    if (usedSenses.has(senseId)) continue;
    const m = input.masteryBySense.get(senseId)!;
    const preferred: SessionExerciseCandidate["kind"][] =
      m.state === "RETAINED" || m.contextualRecognitionCount >= 1
        ? ["active_recall", "word_detective", "context_hunt"]
        : ["word_detective", "context_hunt", "active_recall"];
    if (addSlot(senseId, "due_review", preferred)) {
      dueAdded += 1;
    }
  }

  // Step 3: Fill new vocabulary encounters (target 3, or fill remaining slots for first-day users)
  for (const senseId of newSenses) {
    if (slots.length >= targetSize) break;
    if (usedSenses.has(senseId)) continue;
    addSlot(senseId, "new", ["context_hunt", "word_detective"]);
  }

  // Step 4: If still under targetSize (e.g., exhausted new pool), fill from remaining due or active senses
  for (const senseId of [...dueSenses, ...nonDueActiveSenses]) {
    if (slots.length >= targetSize) break;
    if (usedSenses.has(senseId)) continue;
    addSlot(senseId, "due_review", ["active_recall", "transfer", "word_detective", "context_hunt"]);
  }

  // Re-index positions: put due reviews first, then new, then transfer at the end for a crisp workout arc
  const orderRank: Record<PlannedSessionSlot["bucket"], number> = {
    due_review: 0,
    new: 1,
    transfer: 2,
    revenge: 3,
  };
  slots.sort((a, b) => orderRank[a.bucket] - orderRank[b.bucket]);
  slots.forEach((s, idx) => {
    s.position = idx;
  });

  return {
    mode: "daily",
    targetSize,
    slots,
    composition: {
      newCount: slots.filter((s) => s.bucket === "new").length,
      dueReviewCount: slots.filter((s) => s.bucket === "due_review").length,
      transferCount: slots.filter((s) => s.bucket === "transfer").length,
      revengeCount: 0,
    },
    coverageLimitations,
  };
}

/**
 * Builds the optional Revenge Round (Rövanş) from currently unresolved mistakes
 * and alternate contexts (avoiding the exact exercise ID that was missed whenever
 * another context exists). Cleared historical lapses stay out of the queue so the
 * dashboard count and the round length describe the same set of words.
 */
export function buildRevengeSession(input: {
  pool: SessionExerciseCandidate[];
  masteryBySense: Map<string, UserSenseMastery>;
  maxSize?: number;
}): PlannedSession {
  const bySense = new Map<string, SessionExerciseCandidate[]>();
  for (const ex of input.pool) {
    const list = bySense.get(ex.senseId) ?? [];
    list.push(ex);
    bySense.set(ex.senseId, list);
  }

  const mistakenSenses = [...input.masteryBySense.values()]
    .filter((m) => m.unresolvedMistake)
    .sort((a, b) => b.lapses - a.lapses || a.senseId.localeCompare(b.senseId));
  const targetSize = input.maxSize ?? mistakenSenses.length;

  const slots: PlannedSessionSlot[] = [];
  const usedExercises = new Set<string>();
  const coverageLimitations: string[] = [];

  for (const m of mistakenSenses) {
    if (slots.length >= targetSize) break;
    const exercises = bySense.get(m.senseId) ?? [];
    if (exercises.length === 0) continue;

    const exclude = new Set(usedExercises);
    if (m.lastMissedExerciseId && exercises.length > 1) {
      exclude.add(m.lastMissedExerciseId);
    }
    const seen = new Set(m.seenExerciseIds);
    const picked = pickExerciseForSense(
      exercises,
      ["word_detective", "context_hunt", "transfer", "active_recall"],
      seen,
      exclude,
    );
    if (!picked) continue;

    const coverageNote = !picked.isUnseen
      ? `Rövanş (${m.senseId}) için tüm bağlamlar daha önce görüldüğünden alternatif tekrar seçildi.`
      : undefined;
    if (coverageNote) coverageLimitations.push(coverageNote);

    slots.push({
      position: slots.length,
      senseId: m.senseId,
      exerciseId: picked.chosen.exerciseId,
      kind: picked.chosen.kind,
      bucket: "revenge",
      isUnseenContext: picked.isUnseen,
      ...(coverageNote ? { coverageNote } : {}),
    });
    usedExercises.add(picked.chosen.exerciseId);
  }

  return {
    mode: "revenge",
    targetSize,
    slots,
    composition: {
      newCount: 0,
      dueReviewCount: 0,
      transferCount: 0,
      revengeCount: slots.length,
    },
    coverageLimitations,
  };
}

export function masteryStateLabelTr(state: MasteryState): string {
  switch (state) {
    case "NEW":
      return "Yeni";
    case "DISCOVERED":
      return "Keşfedildi";
    case "LEARNING":
      return "Öğreniliyor";
    case "RETAINED":
      return "Pekiştirildi";
    case "MASTERED":
      return "Ustalaşıldı";
  }
}
