import { Link } from 'react-router-dom';
import type { Group } from '../types';

interface Props {
  groups: Group[];
}

export default function GroupList({ groups }: Props) {
  return (
    <section>
      <div className="page-title">
        <h1>Your groups</h1>
        <Link to="/new" className="button primary">
          New group
        </Link>
      </div>

      {groups.length === 0 ? (
        <p className="empty">No groups yet. Create one to start drawing names.</p>
      ) : (
        <ul className="group-list">
          {groups.map((group) => (
            <li key={group.id}>
              <Link to={`/group/${group.id}`} className="card">
                <h2>{group.name}</h2>
                <p>
                  {group.participants.length} participants
                  {group.assignments ? ' · names drawn 🎁' : ''}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
