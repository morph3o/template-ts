import type { CreateNoteInput, Note } from '@app/shared';
import { desc, sql } from 'drizzle-orm';
import type { Db } from '../db/client.js';
import { notes } from '../db/schema.js';

// Las rutas dependen de esta interfaz, no de Drizzle: así se testean con un fake en memoria.
export interface NotesRepository {
  list(): Promise<Note[]>;
  create(input: CreateNoteInput): Promise<Note>;
}

export interface HealthCheck {
  isDbUp(): Promise<boolean>;
}

function toNote(row: typeof notes.$inferSelect): Note {
  return { id: row.id, title: row.title, createdAt: row.createdAt.toISOString() };
}

export function createDrizzleNotesRepository(db: Db): NotesRepository {
  return {
    async list() {
      const rows = await db.select().from(notes).orderBy(desc(notes.id));
      return rows.map(toNote);
    },
    async create(input) {
      const [row] = await db.insert(notes).values({ title: input.title }).returning();
      if (!row) throw new Error('Insert returned no row');
      return toNote(row);
    },
  };
}

export function createDrizzleHealthCheck(db: Db): HealthCheck {
  return {
    async isDbUp() {
      try {
        await db.execute(sql`select 1`);
        return true;
      } catch {
        return false;
      }
    },
  };
}
