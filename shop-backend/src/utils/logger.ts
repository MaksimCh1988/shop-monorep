export enum LogLevel {
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
  DEBUG = 'debug',
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  data?: any;
  requestId?: string;
  userId?: string;
  ip?: string;
  userAgent?: string;
  method?: string;
  url?: string;
  statusCode?: number;
  responseTime?: number;
  id?: number;
  security?: boolean;
  business?: boolean;
  performance?: boolean;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV !== 'production';

  private formatLog(entry: LogEntry): string {
    const logObject = {
      ...entry,
      timestamp: new Date().toISOString(),
    };

    if (this.isDevelopment) {
      const levelColors = {
        [LogLevel.ERROR]: '\x1b[31m',
        [LogLevel.WARN]: '\x1b[33m',
        [LogLevel.INFO]: '\x1b[36m',
        [LogLevel.DEBUG]: '\x1b[90m',
      };

      const resetColor = '\x1b[0m';
      const color = levelColors[entry.level] || '';

      return `${color}[${logObject.timestamp}] ${entry.level.toUpperCase()}: ${
        entry.message
      }${resetColor}${
        entry.data ? `\n${JSON.stringify(entry.data, null, 2)}` : ''
      }`;
    } else {
      return JSON.stringify(logObject);
    }
  }

  private log(
    level: LogLevel,
    message: string,
    data?: any,
    meta?: Partial<LogEntry>
  ): void {
    const logEntry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      data,
      ...meta,
    };

    const formattedLog = this.formatLog(logEntry);

    if (this.isDevelopment) {
      if (level === LogLevel.ERROR) {
        console.error(formattedLog);
      } else if (level === LogLevel.WARN) {
        console.warn(formattedLog);
      } else {
        console.log(formattedLog);
      }
    } else {
      if (level === LogLevel.ERROR) {
        console.error(formattedLog);
      } else if (level === LogLevel.WARN) {
        console.warn(formattedLog);
      } else {
        console.log(formattedLog);
      }
    }
  }

  error(message: string, data?: any, meta?: Partial<LogEntry>): void {
    this.log(LogLevel.ERROR, message, data, meta);
  }

  warn(message: string, data?: any, meta?: Partial<LogEntry>): void {
    this.log(LogLevel.WARN, message, data, meta);
  }

  info(message: string, data?: any, meta?: Partial<LogEntry>): void {
    this.log(LogLevel.INFO, message, data, meta);
  }

  debug(message: string, data?: any, meta?: Partial<LogEntry>): void {
    if (this.isDevelopment) {
      this.log(LogLevel.DEBUG, message, data, meta);
    }
  }

  httpRequest(req: any, res: any, responseTime: number): void {
    this.info('HTTP Request', {
      method: req.method,
      url: req.url,
      statusCode: res.statusCode,
      responseTime: `${responseTime}ms`,
      ip: req.ip,
      userAgent: req.get('User-Agent'),
    });
  }

  apiOperation(operation: string, data?: any, meta?: Partial<LogEntry>): void {
    this.info(`API Operation: ${operation}`, data, meta);
  }

  apiError(operation: string, error: Error, meta?: Partial<LogEntry>): void {
    this.error(
      `API Error: ${operation}`,
      {
        error: error.message,
        stack: error.stack,
      },
      meta
    );
  }

  dbOperation(operation: string, data?: any, meta?: Partial<LogEntry>): void {
    this.debug(`DB Operation: ${operation}`, data, meta);
  }

  dbError(operation: string, error: Error, meta?: Partial<LogEntry>): void {
    this.error(
      `DB Error: ${operation}`,
      {
        error: error.message,
        stack: error.stack,
      },
      meta
    );
  }

  performance(
    operation: string,
    duration: number,
    meta?: Partial<LogEntry>
  ): void {
    this.info(
      `Performance: ${operation}`,
      {
        duration: `${duration}ms`,
        performance: true,
      },
      meta
    );
  }

  security(event: string, data?: any, meta?: Partial<LogEntry>): void {
    this.warn(`Security: ${event}`, data, {
      ...meta,
      security: true,
    });
  }

  business(operation: string, data?: any, meta?: Partial<LogEntry>): void {
    this.info(`Business: ${operation}`, data, {
      ...meta,
      business: true,
    });
  }
}

export const logger = new Logger();
