/**
 * Error handling types and codes
 */

// Error codes
export enum ErrorCode {
  // Validation errors (1xxx)
  VALIDATION_FAILED = 'ERR_1001',
  INVALID_EVENT = 'ERR_1002',
  INVALID_SCORE = 'ERR_1003',

  // Storage errors (2xxx)
  STORAGE_QUOTA_EXCEEDED = 'ERR_2001',
  STORAGE_READ_FAILED = 'ERR_2002',
  STORAGE_WRITE_FAILED = 'ERR_2003',

  // Game errors (3xxx)
  GAME_LOAD_FAILED = 'ERR_3001',
  GAME_CRASHED = 'ERR_3002',
  PHASER_ERROR = 'ERR_3003',

  // Network errors (4xxx) - Future
  API_ERROR = 'ERR_4001',
  AUTH_ERROR = 'ERR_4002',
}

// Application error interface
export interface AppError {
  code: ErrorCode;
  message: string;
  details?: Record<string, unknown>;
  timestamp: string;
  context?: string;
}

// Custom error class
export class StorageError extends Error {
  constructor(
    public code: ErrorCode,
    message: string,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'StorageError';
  }
}

export class GameError extends Error {
  constructor(
    public code: ErrorCode,
    message: string,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'GameError';
  }
}

