/**
 * Logging utility with structured output
 */

enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: string;
  data?: unknown;
}

class Logger {
  private minLevel: LogLevel = LogLevel.INFO;

  constructor() {
    // Set from environment
    if (import.meta.env.DEV) {
      this.minLevel = LogLevel.DEBUG;
    }
  }

  private log(level: LogLevel, message: string, context?: string, data?: unknown) {
    if (level < this.minLevel) return;

    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
      data,
    };

    // Console output with formatting
    const levelName = LogLevel[level];
    const contextStr = context ? `[${context}]` : '';
    const method = level >= LogLevel.ERROR ? 'error' : level >= LogLevel.WARN ? 'warn' : 'log';

    console[method](`${entry.timestamp} ${levelName} ${contextStr} ${message}`, data || '');

    // Future: Send to external service
    // if (level >= LogLevel.ERROR) {
    //   sendToSentry(entry);
    // }
  }

  debug(message: string, context?: string, data?: unknown) {
    this.log(LogLevel.DEBUG, message, context, data);
  }

  info(message: string, context?: string, data?: unknown) {
    this.log(LogLevel.INFO, message, context, data);
  }

  warn(message: string, context?: string, data?: unknown) {
    this.log(LogLevel.WARN, message, context, data);
  }

  error(message: string, context?: string, data?: unknown) {
    this.log(LogLevel.ERROR, message, context, data);
  }
}

export const logger = new Logger();

