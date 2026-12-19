import { describe, expect, it } from 'vitest';
import type { Group } from '../types';
import { groupsReducer } from './useGroups';

const group: Group = {
  id: 'g1',
  name: 'Family',
  participants: [
    { id: 'a', name: 'Ann', email: '' },
    { id: 'b', name: 'Bob', email: '' },
    { id: 'c', name: 'Cy', email: '' },
  ],
};

describe('groupsReducer', () => {
  it('adds a group', () => {
    expect(groupsReducer([], { type: 'add', group })).toEqual([group]);
  });

  it('removes a group', () => {
    expect(groupsReducer([group], { type: 'remove', id: 'g1' })).toEqual([]);
  });

  it('stores assignments on the matching group only', () => {
    const other = { ...group, id: 'g2' };
    const assignments = [{ giverId: 'a', receiverId: 'b' }];
    const result = groupsReducer([group, other], { type: 'setAssignments', id: 'g1', assignments });
    expect(result[0].assignments).toEqual(assignments);
    expect(result[1].assignments).toBeUndefined();
  });
});
