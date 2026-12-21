/**
 * Returns a shuffled copy of the given array using Fisher-Yates.
 * Does not mutate the original array.
 */
export function shuffle<T>(
  items: readonly T[],
  random: () => number = Math.random
): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const current = result[i]!;
    result[i] = result[j]!;
    result[j] = current;
  }
  return result;
}
