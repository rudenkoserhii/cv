import { describe, expect, it } from 'vitest';
import { shuffle } from '../utils/shuffle';

describe('shuffle', () => {
  it('returns a copy with the same length and elements', () => {
    const items = [1, 2, 3, 4, 5];
    const result = shuffle(items);

    expect(result).toHaveLength(5);
    expect(result.sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5]);
    expect(result).not.toBe(items);
  });

  it('does not mutate the original array', () => {
    const items = ['a', 'b', 'c'];
    const before = [...items];
    shuffle(items);
    expect(items).toEqual(before);
  });

  it('handles empty and single-element arrays', () => {
    expect(shuffle([])).toEqual([]);
    expect(shuffle([7])).toEqual([7]);
  });

  it('is deterministic when a seeded random is provided', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const a = shuffle(items, () => 0.5);
    const b = shuffle(items, () => 0.5);
    expect(a).toEqual(b);
  });
});
