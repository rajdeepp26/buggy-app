import { Request, Response, NextFunction } from 'express';
import logger from '../logger';

export function requestLogger(req: Request, _res: Response, next: NextFunction) {
  const { method, originalUrl, body, params, query } = req as any;
  const requestId = (req as any).requestId || req.headers['x-request-id'] || null;

  logger.info('incoming_request', {
    requestId,
    method,
    route: originalUrl,
    params,
    query,
    body: body || null,
    timestamp: new Date().toISOString()
  });

  next();
}

export default requestLogger;
