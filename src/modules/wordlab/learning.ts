export type MasteryState = "NEW" | "DISCOVERED" | "LEARNING" | "RETAINED" | "MASTERED";

export type ExerciseAttemptKind =
  | "context_hunt"
  | "word_detective"
  | "transfer"
  | "active_recall"
  | "micro_reinforcement";

export type SchedulingPolicy = {
  incorrectDays: number;
  assistedCorrectDays: number;
  unassistedRecognitionDays: number;
  delayedRecallDays: number;
  unseenTransferDays: number;
  /** Multiplier for repeated independent successes after baseline intervals. */
  progressionFactor: number;
  maxIntervalDays: number;
  /** Minimum distinct calendar study days of independent success required for MASTERED. */
  masteredMinDistinctDays: number;
};

export const DEFAULT_SCHEDULING_POLICY: SchedulingPolicy = {
  incorrectDays: 1,
  assistedCorrectDays: 1,
  unassistedRecognitionDays: 2,
  delayedRecallDays: 4,
  unseenTransferDays: 7,
  progressionFactor: 1.8,
  maxIntervalDays: 60,
  masteredMinDistinctDays: 3,
};

export type UserSenseMastery = {
  senseId: string;
  state: MasteryState;
  contextualRecognitionCount: number;
  activeRecallCount: number;
  unseenTransferCount: number;
  /** Distinct YYYY-MM-DD study days on which the learner achieved an unassisted, first-attempt independent success. */
  independentSuccessDays: string[];
  /** Exercise IDs the learner has already been exposed to (used to verify unseen contexts). */
  seenExerciseIds: string[];
  consecutiveIndependentSuccesses: number;
  lapses: number;
  lastIntervalDays: number;
  dueAt: string; // ISO timestamp
  lastReviewedAt: string | null;
  unresolvedMistake: boolean;
  lastMissedExerciseId: string | null;
  unseenPoolExhausted: boolean;
};

export type AttemptEvaluationInput = {
  senseId: string;
  exerciseId: string;
  kind: ExerciseAttemptKind;
  correct: boolean;
  hintsUsed: number;
  isFirstAttempt: boolean;
  now: Date;
  /** True only when the exercise is a transfer context not previously in seenExerciseIds. */
  wasUnseenContext: boolean;
  /** Total available context exercise IDs for this sense (to detect unseen pool exhaustion). */
  availableContextIds?: string[];
};

export type AttemptTransitionResult = {
  next: UserSenseMastery;
  countedAsIndependentEvidence: boolean;
  intervalDays: number;
  demoted: boolean;
  recommendedEndOfSessionReinforcement: boolean;
};

const DAY_MS = 24 * 60 * 60 * 1000;

export function toStudyDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function createInitialMastery(senseId: string, now: Date = new Date()): UserSenseMastery {
  return {
    senseId,
    state: "NEW",
    contextualRecognitionCount: 0,
    activeRecallCount: 0,
    unseenTransferCount: 0,
    independentSuccessDays: [],
    seenExerciseIds: [],
    consecutiveIndependentSuccesses: 0,
    lapses: 0,
    lastIntervalDays: 0,
    dueAt: now.toISOString(),
    lastReviewedAt: null,
    unresolvedMistake: false,
    lastMissedExerciseId: null,
    unseenPoolExhausted: false,
  };
}

/**
 * Pure, deterministic state transition & spaced-repetition scheduler.
 *
 * Core invariants:
 * - Immediate retries (`!isFirstAttempt`), micro-reinforcement checks, and assisted answers (`hintsUsed > 0`)
 *   NEVER count as independent mastery evidence.
 * - MASTERED requires independent success on >= 3 distinct study days, including delayed active recall
 *   and unseen-context transfer.
 * - Failures after RETAINED/MASTERED demote state and reset consecutive streak.
 */
export function applyAttemptTransition(
  current: UserSenseMastery,
  attempt: AttemptEvaluationInput,
  policy: SchedulingPolicy = DEFAULT_SCHEDULING_POLICY,
): AttemptTransitionResult {
  const studyDay = toStudyDay(attempt.now);
  const seenSet = new Set(current.seenExerciseIds);
  if (attempt.kind !== "micro_reinforcement") {
    seenSet.add(attempt.exerciseId);
  }
  const seenExerciseIds = [...seenSet];

  const unseenPoolExhausted = attempt.availableContextIds
    ? attempt.availableContextIds.every((id) => seenSet.has(id))
    : current.unseenPoolExhausted;

  // Immediate micro-reinforcement never changes mastery state or review interval.
  if (attempt.kind === "micro_reinforcement") {
    return {
      next: {
        ...current,
        seenExerciseIds,
        unseenPoolExhausted,
      },
      countedAsIndependentEvidence: false,
      intervalDays: current.lastIntervalDays,
      demoted: false,
      recommendedEndOfSessionReinforcement: false,
    };
  }

  const assisted = attempt.hintsUsed > 0;
  const independentEvidence = attempt.correct && !assisted && attempt.isFirstAttempt;

  // Incorrect or unknown response
  if (!attempt.correct) {
    const demoted = current.state === "MASTERED" || current.state === "RETAINED" || current.state === "LEARNING";
    const nextState: MasteryState =
      current.state === "MASTERED" || current.state === "RETAINED" ? "LEARNING" : "DISCOVERED";
    const intervalDays = policy.incorrectDays;
    return {
      next: {
        ...current,
        state: nextState,
        seenExerciseIds,
        consecutiveIndependentSuccesses: 0,
        lapses: current.lapses + 1,
        lastIntervalDays: intervalDays,
        dueAt: new Date(attempt.now.getTime() + intervalDays * DAY_MS).toISOString(),
        lastReviewedAt: attempt.now.toISOString(),
        unresolvedMistake: true,
        lastMissedExerciseId: attempt.exerciseId,
        unseenPoolExhausted,
      },
      countedAsIndependentEvidence: false,
      intervalDays,
      demoted,
      recommendedEndOfSessionReinforcement: true,
    };
  }

  // Assisted correct or immediate retry -> next-day review, never independent mastery
  if (!independentEvidence) {
    const intervalDays = policy.assistedCorrectDays;
    const nextState: MasteryState = current.state === "NEW" ? "DISCOVERED" : current.state;
    return {
      next: {
        ...current,
        state: nextState,
        seenExerciseIds,
        lastIntervalDays: intervalDays,
        dueAt: new Date(attempt.now.getTime() + intervalDays * DAY_MS).toISOString(),
        lastReviewedAt: attempt.now.toISOString(),
        // Assisted answer does not clear unresolvedMistake on its own unless retried unassisted later
        unseenPoolExhausted,
      },
      countedAsIndependentEvidence: false,
      intervalDays,
      demoted: false,
      recommendedEndOfSessionReinforcement: false,
    };
  }

  // Unassisted, first-attempt independent success!
  const priorDays = new Set(current.independentSuccessDays);
  const isDelayedDay = priorDays.size > 0 && !priorDays.has(studyDay);
  priorDays.add(studyDay);
  const independentSuccessDays = [...priorDays].sort();

  let contextualRecognitionCount = current.contextualRecognitionCount;
  let activeRecallCount = current.activeRecallCount;
  let unseenTransferCount = current.unseenTransferCount;
  let baseInterval = policy.unassistedRecognitionDays;

  if (attempt.kind === "context_hunt" || attempt.kind === "word_detective") {
    contextualRecognitionCount += 1;
    baseInterval = policy.unassistedRecognitionDays;
  } else if (attempt.kind === "active_recall") {
    // Delayed active recall gets full credit; same-day recall still records progress but shorter interval
    if (isDelayedDay || current.lastReviewedAt !== null) {
      activeRecallCount += 1;
      baseInterval = policy.delayedRecallDays;
    } else {
      activeRecallCount += 1;
      baseInterval = policy.unassistedRecognitionDays;
    }
  } else if (attempt.kind === "transfer") {
    if (attempt.wasUnseenContext) {
      unseenTransferCount += 1;
      baseInterval = policy.unseenTransferDays;
    } else {
      // Pool exhausted / previously seen context: never label as unseen transfer
      contextualRecognitionCount += 1;
      baseInterval = policy.unassistedRecognitionDays;
    }
  }

  const nextConsecutive = current.consecutiveIndependentSuccesses + 1;
  let intervalDays = baseInterval;
  if (current.lastIntervalDays >= baseInterval && nextConsecutive >= 2) {
    intervalDays = Math.min(
      policy.maxIntervalDays,
      Math.round(current.lastIntervalDays * policy.progressionFactor),
    );
  }

  // Determine next MasteryState
  const meetsMastered =
    independentSuccessDays.length >= policy.masteredMinDistinctDays &&
    activeRecallCount >= 1 &&
    unseenTransferCount >= 1 &&
    contextualRecognitionCount >= 1;

  let nextState: MasteryState = current.state;
  if (meetsMastered) {
    nextState = "MASTERED";
  } else if (
    independentSuccessDays.length >= 2 &&
    (activeRecallCount >= 1 || unseenTransferCount >= 1 || contextualRecognitionCount >= 2)
  ) {
    nextState = "RETAINED";
  } else if (contextualRecognitionCount >= 1 || activeRecallCount >= 1 || unseenTransferCount >= 1) {
    nextState = "LEARNING";
  } else {
    nextState = "DISCOVERED";
  }

  return {
    next: {
      ...current,
      state: nextState,
      contextualRecognitionCount,
      activeRecallCount,
      unseenTransferCount,
      independentSuccessDays,
      seenExerciseIds,
      consecutiveIndependentSuccesses: nextConsecutive,
      lastIntervalDays: intervalDays,
      dueAt: new Date(attempt.now.getTime() + intervalDays * DAY_MS).toISOString(),
      lastReviewedAt: attempt.now.toISOString(),
      unresolvedMistake: false,
      lastMissedExerciseId: null,
      unseenPoolExhausted,
    },
    countedAsIndependentEvidence: true,
    intervalDays,
    demoted: false,
    recommendedEndOfSessionReinforcement: false,
  };
}
