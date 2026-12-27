import type { Note } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { buildApp } from './app.js';
import type { HealthCheck, NotesRepository } from './notes/repository.js';

function fakeNotes(): NotesRepository {
  const items: Note[] = [];
  return {
    async list() {
      return [...items].reverse();
    },
    async create({ title }) {
      const note = { id: items.length + 1, title, createdAt: new Date(0).toISOString() };
      items.push(note);
      return note;
    },
  };
}

const dbUp: HealthCheck = { isDbUp: async () => true };
const dbDown: HealthCheck = { isDbUp: async () => false };

describe('GET /api/health', () => {
  it('reports ok when the database is up', async () => {
    const app = buildApp({ notes: fakeNotes(), health: dbUp });
    const res = await app.inject({ method: 'GET', url: '/api/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ status: 'ok', db: 'up' });
  });

  it('reports degraded when the database is down', async () => {
    const app = buildApp({ notes: fakeNotes(), health: dbDown });
    const res = await app.inject({ method: 'GET', url: '/api/health' });
    expect(res.json()).toEqual({ status: 'degraded', db: 'down' });
  });
});

describe('/api/notes', () => {
  it('creates a note and lists it', async () => {
    const app = buildApp({ notes: fakeNotes(), health: dbUp });
    const created = await app.inject({
      method: 'POST',
      url: '/api/notes',
      payload: { title: '  Primera nota  ' },
    });
    expect(created.statusCode).toBe(201);
    expect(created.json()).toMatchObject({ id: 1, title: 'Primera nota' });

    const list = await app.inject({ method: 'GET', url: '/api/notes' });
    expect(list.json()).toHaveLength(1);
  });

  it('rejects a missing title', async () => {
    const app = buildApp({ notes: fakeNotes(), health: dbUp });
    const res = await app.inject({ method: 'POST', url: '/api/notes', payload: {} });
    expect(res.statusCode).toBe(400);
  });

  it('rejects a blank title', async () => {
    const app = buildApp({ notes: fakeNotes(), health: dbUp });
    const res = await app.inject({ method: 'POST', url: '/api/notes', payload: { title: '   ' } });
    expect(res.statusCode).toBe(400);
  });
});
