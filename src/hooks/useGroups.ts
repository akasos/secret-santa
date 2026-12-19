import { useCallback, useEffect, useReducer } from 'react';
import type { Assignment, Group } from '../types';

export const STORAGE_KEY = 'secret-santa:groups';

type Action =
  | { type: 'add'; group: Group }
  | { type: 'remove'; id: string }
  | { type: 'setAssignments'; id: string; assignments: Assignment[] };

export function groupsReducer(state: Group[], action: Action): Group[] {
  switch (action.type) {
    case 'add':
      return [...state, action.group];
    case 'remove':
      return state.filter((group) => group.id !== action.id);
    case 'setAssignments':
      return state.map((group) =>
        group.id === action.id ? { ...group, assignments: action.assignments } : group,
      );
    default:
      return state;
  }
}

function load(): Group[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Group[]) : [];
  } catch {
    return [];
  }
}

export function useGroups() {
  const [groups, dispatch] = useReducer(groupsReducer, undefined, load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
    } catch {
      // Storage may be unavailable (private mode, quota); the app still works in memory.
    }
  }, [groups]);

  const addGroup = useCallback((group: Group) => dispatch({ type: 'add', group }), []);
  const removeGroup = useCallback((id: string) => dispatch({ type: 'remove', id }), []);
  const setAssignments = useCallback(
    (id: string, assignments: Assignment[]) => dispatch({ type: 'setAssignments', id, assignments }),
    [],
  );

  return { groups, addGroup, removeGroup, setAssignments };
}

export type GroupsApi = ReturnType<typeof useGroups>;
