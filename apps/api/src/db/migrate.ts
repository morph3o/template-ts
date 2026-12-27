import { migrate } from 'drizzle-orm/postgres-js/migrator';
import { loadConfig } from '../config.js';
import { createDb } from './client.js';

const { databaseUrl } = loadConfig();
const { db, close } = createDb(databaseUrl);

try {
  await migrate(db, { migrationsFolder: new URL('../../drizzle', import.meta.url).pathname });
  console.warn('Migraciones aplicadas');
} finally {
  await close();
}
