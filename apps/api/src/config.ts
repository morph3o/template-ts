export type Config = {
  port: number;
  databaseUrl: string;
};

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  return {
    port: Number(env.API_PORT ?? 3000),
    databaseUrl: env.DATABASE_URL ?? 'postgres://app:app@localhost:5432/app',
  };
}
