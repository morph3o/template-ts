import type { HealthStatus, Note } from '@app/shared';
import { type FormEvent, useEffect, useState } from 'react';
import type { Api } from './api';

export function App({ api }: { api: Api }) {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .health()
      .then(setHealth)
      .catch(() => setHealth({ status: 'degraded', db: 'down' }));
    api
      .listNotes()
      .then(setNotes)
      .catch(() => setError('No se pudieron cargar las notas'));
  }, [api]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    try {
      const note = await api.createNote(trimmed);
      setNotes((prev) => [note, ...prev]);
      setTitle('');
      setError(null);
    } catch {
      setError('No se pudo guardar la nota');
    }
  }

  return (
    <main>
      <h1>template-ts</h1>
      <p data-testid="health">API: {health ? `${health.status} (db ${health.db})` : 'cargando…'}</p>

      <form onSubmit={onSubmit}>
        <label htmlFor="title">Nueva nota</label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Agregar</button>
      </form>

      {error && <p role="alert">{error}</p>}

      <ul aria-label="Notas">
        {notes.map((note) => (
          <li key={note.id}>{note.title}</li>
        ))}
      </ul>
    </main>
  );
}
