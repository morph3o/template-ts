import type { HealthStatus, Note } from '@app/shared';

// Los componentes dependen de esta interfaz: en tests se pasa un fake.
export interface Api {
  health(): Promise<HealthStatus>;
  listNotes(): Promise<Note[]>;
  createNote(title: string): Promise<Note>;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { 'content-type': 'application/json', ...init?.headers },
  });
  if (!res.ok) throw new Error(`${init?.method ?? 'GET'} ${path} failed: ${res.status}`);
  return (await res.json()) as T;
}

export function createHttpApi(): Api {
  return {
    health: () => request<HealthStatus>('/api/health'),
    listNotes: () => request<Note[]>('/api/notes'),
    createNote: (title) =>
      request<Note>('/api/notes', { method: 'POST', body: JSON.stringify({ title }) }),
  };
}
