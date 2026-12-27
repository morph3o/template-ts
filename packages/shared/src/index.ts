// Contratos compartidos entre apps/api y apps/web.
// Solo tipos: este paquete no debe tener código de runtime.

export type HealthStatus = {
  status: 'ok' | 'degraded';
  db: 'up' | 'down';
};

export type Note = {
  id: number;
  title: string;
  createdAt: string;
};

export type CreateNoteInput = {
  title: string;
};

export type ApiError = {
  error: string;
};
