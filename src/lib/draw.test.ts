import { describe, expect, it } from 'vitest';
import { MIN_PARTICIPANTS, drawAssignments, shuffle } from './draw';

/** Small deterministic PRNG (mulberry32) so failures are reproducible. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ids = (n: number) => Array.from({ length: n }, (_, i) => `p${i}`);

describe('shuffle', () => {
  it('returns a permutation without mutating the input', () => {
    const input = ids(10);
    const copy = [...input];
    const result = shuffle(input, seeded(1));
    expect(input).toEqual(copy);
    expect([...result].sort()).toEqual([...input].sort());
  });
});

describe('drawAssignments', () => {
  it.each([3, 4, 5, 8, 25])('produces a valid pairing for %i people across many draws', (n) => {
    const participants = ids(n);
    for (let seed = 0; seed < 300; seed++) {
      const assignments = drawAssignments(participants, seeded(seed));

      expect(assignments).toHaveLength(n);
      // everyone gives exactly once and receives exactly once
      expect(new Set(assignments.map((a) => a.giverId))).toEqual(new Set(participants));
      expect(new Set(assignments.map((a) => a.receiverId))).toEqual(new Set(participants));
      // nobody draws themselves
      expect(assignments.every((a) => a.giverId !== a.receiverId)).toBe(true);
      // nobody just swaps gifts with one other person
      const receiverOf = new Map(assignments.map((a) => [a.giverId, a.receiverId]));
      expect(assignments.every((a) => receiverOf.get(a.receiverId) !== a.giverId)).toBe(true);
    }
  });

  it('is actually random: different seeds give different results', () => {
    const results = new Set<string>();
    for (let seed = 0; seed < 50; seed++) {
      results.add(JSON.stringify(drawAssignments(ids(6), seeded(seed))));
    }
    expect(results.size).toBeGreaterThan(10);
  });

  it('rejects groups that are too small', () => {
    expect(() => drawAssignments(ids(MIN_PARTICIPANTS - 1))).toThrow(/at least/i);
  });

  it('rejects duplicate ids', () => {
    expect(() => drawAssignments(['a', 'b', 'a'])).toThrow(/unique/i);
  });
});
