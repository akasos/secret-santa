import type { Assignment } from '../types';

export const MIN_PARTICIPANTS = 3;

/** Fisher-Yates shuffle, returns a new array. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Randomly pairs everyone with a gift receiver.
 *
 * The participants are shuffled into a ring and each person gives to the next
 * one in the ring. This guarantees that:
 *  - nobody draws themselves,
 *  - everybody gives exactly one gift and receives exactly one gift,
 *  - (for 3+ people) two people never simply swap gifts with each other.
 */
export function drawAssignments(
  participantIds: readonly string[],
  random: () => number = Math.random,
): Assignment[] {
  if (participantIds.length < MIN_PARTICIPANTS) {
    throw new Error(`At least ${MIN_PARTICIPANTS} participants are needed to draw names.`);
  }
  if (new Set(participantIds).size !== participantIds.length) {
    throw new Error('Participant ids must be unique.');
  }

  const ring = shuffle(participantIds, random);
  return ring.map((giverId, index) => ({
    giverId,
    receiverId: ring[(index + 1) % ring.length],
  }));
}
