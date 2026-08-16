import { Request, Response, NextFunction } from 'express';
import logger from '../logger';

export function validationErrorLogger(req: Request, res: Response, next: NextFunction) {
  const oldJson = res.json.bind(res) as any;

  res.json = (body: any) => {
    try {
      // Only log when the response body is a validation error from express-validator
      // which uses the shape: { errors: [...] }
      if (res.statusCode === 400 && body && Array.isArray(body.errors)) {
        const message = body.errors.map((e: any) => e.msg).join('; ');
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
