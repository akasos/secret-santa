import { MIN_PARTICIPANTS } from './draw';

export interface ParticipantDraft {
  id: string;
  name: string;
  email: string;
}

export interface GroupDraft {
  name: string;
  participants: ParticipantDraft[];
}

export interface RowErrors {
  name?: string;
  email?: string;
}

export interface FormErrors {
  groupName?: string;
  /** Errors that are not tied to a single row, e.g. "not enough participants". */
  participants?: string;
  /** Row errors keyed by participant id. */
  rows: Record<string, RowErrors>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isBlankRow = (row: ParticipantDraft): boolean =>
  row.name.trim() === '' && row.email.trim() === '';

/** Rows the user actually filled in (completely empty rows are ignored). */
export const filledRows = (rows: ParticipantDraft[]): ParticipantDraft[] =>
  rows.filter((row) => !isBlankRow(row));

export function validateGroup(draft: GroupDraft): FormErrors {
  const errors: FormErrors = { rows: {} };

  if (draft.name.trim() === '') {
    errors.groupName = 'Please enter a group name.';
  }

  const rows = filledRows(draft.participants);
  const setError = (id: string, field: keyof RowErrors, message: string) => {
    errors.rows[id] = { ...errors.rows[id], [field]: message };
  };

  const seenNames = new Map<string, string>();
  const seenEmails = new Map<string, string>();

  for (const row of rows) {
    const name = row.name.trim();
    const email = row.email.trim();

    if (name === '') {
      setError(row.id, 'name', 'Name is required.');
    } else {
      const key = name.toLowerCase();
      const firstId = seenNames.get(key);
      if (firstId) {
        setError(firstId, 'name', 'Duplicate name.');
        setError(row.id, 'name', 'Duplicate name.');
      } else {
        seenNames.set(key, row.id);
      }
    }

    if (email !== '') {
      if (!EMAIL_PATTERN.test(email)) {
        setError(row.id, 'email', 'Enter a valid email address.');
      } else {
        const key = email.toLowerCase();
        const firstId = seenEmails.get(key);
        if (firstId) {
          setError(firstId, 'email', 'Duplicate email.');
          setError(row.id, 'email', 'Duplicate email.');
        } else {
          seenEmails.set(key, row.id);
        }
      }
    }
  }

  if (rows.length < MIN_PARTICIPANTS) {
    errors.participants = `Add at least ${MIN_PARTICIPANTS} participants.`;
  }

  return errors;
}

export const hasErrors = (errors: FormErrors): boolean =>
  Boolean(errors.groupName) || Boolean(errors.participants) || Object.keys(errors.rows).length > 0;
