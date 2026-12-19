import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { STORAGE_KEY } from '../hooks/useGroups';
import App from './App';

const renderApp = (route = '/') =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );

async function createGroup(user: ReturnType<typeof userEvent.setup>, names: string[]) {
  await user.click(screen.getByRole('link', { name: /new group/i }));
  await user.type(screen.getByLabelText(/group name/i), 'Family');
  for (let i = 0; i < names.length; i++) {
    if (i >= 3) await user.click(screen.getByRole('button', { name: /add person/i }));
    await user.type(screen.getByLabelText(`Participant ${i + 1} name`), names[i]);
  }
  await user.click(screen.getByRole('button', { name: /create group/i }));
}

describe('Secret Santa app', () => {
  it('shows an empty state', () => {
    renderApp();
    expect(screen.getByText(/no groups yet/i)).toBeInTheDocument();
  });

  it('shows validation errors and does not create an invalid group', async () => {
    const user = userEvent.setup();
    renderApp('/new');

    await user.click(screen.getByRole('button', { name: /create group/i }));

    expect(screen.getByText(/please enter a group name/i)).toBeInTheDocument();
    expect(screen.getByText(/add at least 3 participants/i)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')).toEqual([]);
    expect(screen.getByRole('heading', { name: /new group/i })).toBeInTheDocument();
  });

  it('keeps at least the minimum number of rows', async () => {
    renderApp('/new');
    for (const button of screen.getAllByRole('button', { name: /remove participant/i })) {
      expect(button).toBeDisabled();
    }
  });

  it('creates a group, draws names and reveals matches one at a time', async () => {
    const user = userEvent.setup();
    renderApp();

    await createGroup(user, ['Ann', 'Bob', 'Cy', 'Di']);
    expect(screen.getByRole('heading', { name: 'Family' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /draw names/i }));

    const rows = screen.getAllByRole('listitem');
    expect(rows).toHaveLength(4);
    // Matches stay hidden until revealed
    expect(screen.queryByText(/🎁/)).not.toBeInTheDocument();

    const annRow = rows.find((r) => within(r).queryByText('Ann', { selector: '.giver' }))!;
    await user.click(within(annRow).getByRole('button', { name: /reveal/i }));

    const revealed = within(annRow).getByText(/🎁/).textContent!;
    expect(revealed).not.toContain('Ann');
    expect(screen.getAllByText(/🎁/)).toHaveLength(1);

    await user.click(within(annRow).getByRole('button', { name: /hide/i }));
    expect(screen.queryByText(/🎁/)).not.toBeInTheDocument();
  });

  it('persists groups across reloads', async () => {
    const user = userEvent.setup();
    const { unmount } = renderApp();
    await createGroup(user, ['Ann', 'Bob', 'Cy']);
    unmount();

    renderApp();
    expect(screen.getByRole('link', { name: /family/i })).toBeInTheDocument();
  });

  it('deletes a group after confirmation', async () => {
    const user = userEvent.setup();
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    renderApp();

    await createGroup(user, ['Ann', 'Bob', 'Cy']);
    await user.click(screen.getByRole('button', { name: /delete group/i }));

    expect(screen.getByText(/no groups yet/i)).toBeInTheDocument();
  });
});
