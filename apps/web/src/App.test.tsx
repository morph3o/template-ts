import type { Note } from '@app/shared';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import type { Api } from './api';

function fakeApi(initial: Note[] = []): Api {
  const notes = [...initial];
  return {
    health: async () => ({ status: 'ok', db: 'up' }),
    listNotes: async () => [...notes],
    createNote: async (title) => {
      const note = { id: notes.length + 1, title, createdAt: new Date(0).toISOString() };
      notes.unshift(note);
      return note;
    },
  };
}

describe('App', () => {
  it('shows the API health', async () => {
    render(<App api={fakeApi()} />);
    expect(await screen.findByText('API: ok (db up)')).toBeInTheDocument();
  });

  it('lists existing notes', async () => {
    render(<App api={fakeApi([{ id: 1, title: 'Hola', createdAt: '' }])} />);
    expect(await screen.findByText('Hola')).toBeInTheDocument();
  });

  it('adds a note from the form', async () => {
    const user = userEvent.setup();
    render(<App api={fakeApi()} />);
    await user.type(screen.getByLabelText('Nueva nota'), 'Comprar pan');
    await user.click(screen.getByRole('button', { name: 'Agregar' }));
    expect(await screen.findByText('Comprar pan')).toBeInTheDocument();
    expect(screen.getByLabelText('Nueva nota')).toHaveValue('');
  });
});
