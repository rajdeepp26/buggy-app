import { Request, Response, NextFunction } from 'express';
import logger from '../logger';

export function validationErrorLogger(req: Request, res: Response, next: NextFunction) {
  const oldJson = res.json.bind(res) as any;

  res.json = (body: any) => {
    try {
      if (res.statusCode === 400) {
        const message = body && body.errors ? body.errors.map((e: any) => e.msg).join('; ') : 'validation failed';
        logger.error(message, {
          route: req.originalUrl,
          requestId: (req as any).requestId || null,
          validation: body,
          timestamp: new Date().toISOString()
        });
      }
    } catch (err) {
      // don't let logging interfere with response
      logger.error('validationErrorLogger failure', { err: (err as Error).message });
    }
    return oldJson(body);
  };

  next();
}

export default validationErrorLogger;
