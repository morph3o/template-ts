import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

// Tabla de ejemplo. Las apps nuevas la reemplazan por su propio dominio.
export const notes = pgTable('notes', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});
