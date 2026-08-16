import { Request, Response, NextFunction } from 'express';
import logger from '../logger';

export function errorHandler(err: any, req: Request, res: Response, _next: NextFunction) {
  const requestId = (req as any).requestId || req.headers['x-request-id'] || null;
  const payload = {
    level: 'error',
    message: err?.message || 'Unknown error',
    stack: err?.stack || null,
    route: req.originalUrl,
    requestId,
    timestamp: new Date().toISOString()
  } as any;

  // Log as structured JSON without duplicating the message field.
  // Using logger.log with a single object avoids passing the message twice
  // (first arg becomes message and meta may also contain message).
  logger.log({ level: 'error', ...payload });

  const status = err?.status || 500;
  res.status(status).json({ error: payload.message, requestId });
}
