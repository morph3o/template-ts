import { buildApp } from './app.js';
import { loadConfig } from './config.js';
import { createDb } from './db/client.js';
import { createDrizzleHealthCheck, createDrizzleNotesRepository } from './notes/repository.js';

const config = loadConfig();
const { db, close } = createDb(config.databaseUrl);

const app = buildApp(
  { notes: createDrizzleNotesRepository(db), health: createDrizzleHealthCheck(db) },
  { logger: true },
);

app.addHook('onClose', async () => {
  await close();
});

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    void app.close().then(() => process.exit(0));
  });
}

await app.listen({ port: config.port, host: '0.0.0.0' });
