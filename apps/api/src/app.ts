import type { ApiError, CreateNoteInput, HealthStatus, Note } from '@app/shared';
import Fastify, { type FastifyServerOptions } from 'fastify';
import type { HealthCheck, NotesRepository } from './notes/repository.js';

export type AppDeps = {
  notes: NotesRepository;
  health: HealthCheck;
};

export function buildApp(deps: AppDeps, opts: FastifyServerOptions = {}) {
  const app = Fastify(opts);

  app.get<{ Reply: HealthStatus }>('/api/health', async () => {
    const dbUp = await deps.health.isDbUp();
    return { status: dbUp ? 'ok' : 'degraded', db: dbUp ? 'up' : 'down' };
  });

  app.get<{ Reply: Note[] }>('/api/notes', async () => deps.notes.list());

  app.post<{ Body: CreateNoteInput; Reply: Note | ApiError }>(
    '/api/notes',
    {
      schema: {
        body: {
          type: 'object',
          required: ['title'],
          additionalProperties: false,
          properties: { title: { type: 'string', minLength: 1, maxLength: 200 } },
        },
      },
    },
    async (request, reply) => {
      const title = request.body.title.trim();
      if (title.length === 0) {
        return reply.code(400).send({ error: 'title must not be blank' });
      }
      const note = await deps.notes.create({ title });
      return reply.code(201).send(note);
    },
  );

  return app;
}
