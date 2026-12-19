import { describe, expect, it } from 'vitest';
import { ParticipantDraft, hasErrors, validateGroup } from './validation';

const row = (id: string, name = '', email = ''): ParticipantDraft => ({ id, name, email });

const valid = [row('1', 'Ann'), row('2', 'Bob'), row('3', 'Cy')];

describe('validateGroup', () => {
  it('accepts a valid group', () => {
    expect(hasErrors(validateGroup({ name: 'Family', participants: valid }))).toBe(false);
  });

  it('requires a non-blank group name', () => {
    const errors = validateGroup({ name: '   ', participants: valid });
    expect(errors.groupName).toBeTruthy();
  });

  it('ignores completely empty rows but requires enough participants', () => {
    const errors = validateGroup({
      name: 'Family',
      participants: [row('1', 'Ann'), row('2', 'Bob'), row('3'), row('4')],
    });
    expect(errors.participants).toMatch(/at least 3/i);
    expect(errors.rows).toEqual({});
  });

  it('flags a row that has an email but no name', () => {
    const errors = validateGroup({
      name: 'Family',
      participants: [...valid, row('4', '', 'x@example.com')],
    });
    expect(errors.rows['4'].name).toBeTruthy();
  });

  it('validates email format and treats email as optional', () => {
    const errors = validateGroup({
      name: 'Family',
      participants: [row('1', 'Ann', 'nope'), row('2', 'Bob', 'bob@example.com'), row('3', 'Cy')],
    });
    expect(errors.rows['1'].email).toBeTruthy();
    expect(errors.rows['2']).toBeUndefined();
    expect(errors.rows['3']).toBeUndefined();
  });

  it('flags every row involved in a duplicate name (case-insensitive)', () => {
    const errors = validateGroup({
      name: 'Family',
      participants: [row('1', 'Ann'), row('2', 'ann '), row('3', 'Cy')],
    });
    expect(errors.rows['1'].name).toMatch(/duplicate/i);
    expect(errors.rows['2'].name).toMatch(/duplicate/i);
    expect(errors.rows['3']).toBeUndefined();
  });

  it('flags duplicate emails', () => {
    const errors = validateGroup({
      name: 'Family',
      participants: [
        row('1', 'Ann', 'a@example.com'),
        row('2', 'Bob', 'A@example.com'),
        row('3', 'Cy'),
      ],
    });
    expect(errors.rows['1'].email).toMatch(/duplicate/i);
    expect(errors.rows['2'].email).toMatch(/duplicate/i);
  });
});
