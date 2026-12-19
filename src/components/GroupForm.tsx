import { FormEvent, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MIN_PARTICIPANTS } from '../lib/draw';
import { newId } from '../lib/id';
import {
  ParticipantDraft,
  filledRows,
  hasErrors,
  validateGroup,
} from '../lib/validation';
import type { Group } from '../types';

interface Props {
  onCreate: (group: Group) => void;
}

const emptyRow = (): ParticipantDraft => ({ id: newId(), name: '', email: '' });

export default function GroupForm({ onCreate }: Props) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [rows, setRows] = useState<ParticipantDraft[]>(() =>
    Array.from({ length: MIN_PARTICIPANTS }, emptyRow),
  );
  const [submitted, setSubmitted] = useState(false);

  // Errors are only shown after the first submit attempt, then stay live.
  const errors = useMemo(
    () => (submitted ? validateGroup({ name, participants: rows }) : null),
    [submitted, name, rows],
  );

  const updateRow = (id: string, field: 'name' | 'email', value: string) =>
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [field]: value } : row)));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    const result = validateGroup({ name, participants: rows });
    if (hasErrors(result)) return;

    const group: Group = {
      id: newId(),
      name: name.trim(),
      participants: filledRows(rows).map((row) => ({
        id: row.id,
        name: row.name.trim(),
        email: row.email.trim(),
      })),
    };
    onCreate(group);
    navigate(`/group/${group.id}`);
  };

  return (
    <section>
      <h1>New group</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="group-name">Group name</label>
          <input
            id="group-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(errors?.groupName)}
            placeholder="e.g. Family 2026"
          />
          {errors?.groupName && <p className="error">{errors.groupName}</p>}
        </div>

        <h2>Participants</h2>
        <ol className="participant-rows">
          {rows.map((row, index) => {
            const rowErrors = errors?.rows[row.id];
            return (
              <li key={row.id}>
                <div className="field">
                  <input
                    aria-label={`Participant ${index + 1} name`}
                    placeholder="Name"
                    autoComplete="off"
                    value={row.name}
                    onChange={(event) => updateRow(row.id, 'name', event.target.value)}
                    aria-invalid={Boolean(rowErrors?.name)}
                  />
                  {rowErrors?.name && <p className="error">{rowErrors.name}</p>}
                </div>
                <div className="field">
                  <input
                    aria-label={`Participant ${index + 1} email`}
                    placeholder="Email (optional)"
                    type="email"
                    autoComplete="off"
                    value={row.email}
                    onChange={(event) => updateRow(row.id, 'email', event.target.value)}
                    aria-invalid={Boolean(rowErrors?.email)}
                  />
                  {rowErrors?.email && <p className="error">{rowErrors.email}</p>}
                </div>
                <button
                  type="button"
                  className="button"
                  aria-label={`Remove participant ${index + 1}`}
                  disabled={rows.length <= MIN_PARTICIPANTS}
                  onClick={() => setRows((current) => current.filter((r) => r.id !== row.id))}
                >
                  Remove
                </button>
              </li>
            );
          })}
        </ol>
        {errors?.participants && <p className="error">{errors.participants}</p>}

        <div className="actions">
          <button type="button" className="button" onClick={() => setRows((r) => [...r, emptyRow()])}>
            Add person
          </button>
          <button type="submit" className="button primary">
            Create group
          </button>
          <Link to="/" className="button">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}
