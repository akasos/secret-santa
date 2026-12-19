import { Link, Route, Routes } from 'react-router-dom';
import { useGroups } from '../hooks/useGroups';
import GroupDetail from './GroupDetail';
import GroupForm from './GroupForm';
import GroupList from './GroupList';

export default function App() {
  const groupsApi = useGroups();

  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="brand">
          🎅 Secret Santa
        </Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<GroupList groups={groupsApi.groups} />} />
          <Route path="/new" element={<GroupForm onCreate={groupsApi.addGroup} />} />
          <Route path="/group/:id" element={<GroupDetail {...groupsApi} />} />
          <Route
            path="*"
            element={
              <p>
                Page not found. <Link to="/">Back to your groups</Link>
              </p>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
