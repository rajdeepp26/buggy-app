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

  // Log as structured JSON (winston will combine with its own timestamp/format)
  logger.error(payload.message, payload);

  const status = err?.status || 500;
  res.status(status).json({ error: payload.message, requestId });
}
