import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { GroupsApi } from '../hooks/useGroups';
import { drawAssignments } from '../lib/draw';

type Props = Pick<GroupsApi, 'groups' | 'removeGroup' | 'setAssignments'>;

export default function GroupDetail({ groups, removeGroup, setAssignments }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(new Set());

  const group = groups.find((g) => g.id === id);
  if (!group) {
    return (
      <p>
        That group doesn't exist. <Link to="/">Back to your groups</Link>
      </p>
    );
  }

  const nameOf = (participantId: string) =>
    group.participants.find((p) => p.id === participantId)?.name ?? 'Unknown';

  const handleDraw = () => {
    if (group.assignments && !window.confirm('Draw again? The current pairings will be replaced.')) {
      return;
    }
    setAssignments(group.id, drawAssignments(group.participants.map((p) => p.id)));
    setRevealed(new Set());
  };

  const handleDelete = () => {
    if (!window.confirm(`Delete "${group.name}"?`)) return;
    removeGroup(group.id);
    navigate('/');
  };

  const toggle = (giverId: string) =>
    setRevealed((current) => {
      const next = new Set(current);
      if (!next.delete(giverId)) next.add(giverId);
      return next;
    });

  return (
    <section>
      <div className="page-title">
        <h1>{group.name}</h1>
        <Link to="/" className="button">
          All groups
        </Link>
      </div>

      {!group.assignments && (
        <>
          <ul className="participants">
            {group.participants.map((p) => (
              <li key={p.id}>
                {p.name}
                {p.email && <span className="muted"> · {p.email}</span>}
              </li>
            ))}
          </ul>
          <p className="muted">Everyone is in? Draw names so each person gets someone to buy a gift for.</p>
        </>
      )}

      {group.assignments && (
        <>
          <p className="muted">Pass the screen around: each person reveals only their own match.</p>
          <ul className="assignments">
            {group.assignments.map(({ giverId, receiverId }) => {
              const isRevealed = revealed.has(giverId);
              return (
                <li key={giverId}>
                  <span className="giver">{nameOf(giverId)}</span>
                  <span className="receiver" data-testid={`receiver-${giverId}`}>
                    {isRevealed ? `🎁 ${nameOf(receiverId)}` : '••••••'}
                  </span>
                  <button type="button" className="button" onClick={() => toggle(giverId)}>
                    {isRevealed ? 'Hide' : 'Reveal'}
                    <span className="visually-hidden"> match for {nameOf(giverId)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <div className="actions">
        <button type="button" className="button primary" onClick={handleDraw}>
          {group.assignments ? 'Draw again' : 'Draw names'}
        </button>
        <button type="button" className="button danger" onClick={handleDelete}>
          Delete group
        </button>
      </div>
    </section>
  );
}
