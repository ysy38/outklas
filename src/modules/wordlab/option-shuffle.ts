/**
 * Deterministic option-order shuffle for a single attempt.
 * Same (attemptId, exerciseId) always yields the same permutation so hints,
 * submit, and refresh cannot reshuffle. A new session id is a new attempt.
 *
 * Hash is isomorphic (no node:crypto) so display helpers can ship in the client bundle.
 */
export function optionShuffleSeed(attemptId: string, exerciseId: string): string {
  return `${attemptId}:${exerciseId}`;
}

function mulberry32(seed: number) {
  return function next() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedToUint32(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function shuffleOptionsBySeed<T extends { id: string }>(options: readonly T[], seed: string): T[] {
  const out = [...options];
  if (out.length < 2) return out;
  const rand = mulberry32(seedToUint32(seed));
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const current = out[i]!;
    out[i] = out[j]!;
    out[j] = current;
  }
  return out;
}

/** Display letter for shuffled position (A=first shown). Grading still uses stable option ids. */
export function displayOptionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}
