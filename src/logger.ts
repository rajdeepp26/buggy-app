import { createLogger, format, transports } from 'winston';
import * as fs from 'fs';
import * as path from 'path';

const logsDir = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.json()
  ),
  transports: [
    new transports.File({ filename: path.join(logsDir, 'app.log') }),
    new transports.Console({ level: 'debug', format: format.simple() })
  ],
  exitOnError: false
});

export default logger;
