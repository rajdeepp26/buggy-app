import express from 'express';
import ordersRouter from './routes/orders.routes';
import usersRouter from './routes/users.routes';
import externalRouter from './routes/external.routes';
import { errorHandler } from './middleware/errorHandler';
import logger from './logger';
import { randomUUID } from 'crypto';
import requestLogger from './middleware/requestLogger';
import validationErrorLogger from './middleware/validationErrorLogger';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Attach a request id for easier tracing
app.use((req, _res, next) => {
  (req as any).requestId = (req.headers['x-request-id'] as string) || randomUUID();
  next();
});

// Log incoming requests for observability
app.use(requestLogger as any);

// Capture and log validation (400) responses so the watcher can surface data issues
app.use(validationErrorLogger as any);

app.use('/orders', ordersRouter);
app.use('/users', usersRouter);
app.use('/external', externalRouter);

app.get('/', (_req, res) => res.json({ ok: true, service: 'buggy-app' }));

// Health endpoint
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// error handler should be last
app.use(errorHandler as any);

app.listen(port, () => {
  logger.info(`buggy-app listening on port ${port}`);
  logger.info('startup', { route: '/', timestamp: new Date().toISOString() });
  console.log(`Listening on http://localhost:${port}`);
});
