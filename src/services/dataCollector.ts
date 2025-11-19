/**
 * DataCollector - Central event tracking system for all games
 * Collects behavioral events and manages sessions
 */

import { BehavioralEvent, GameSession } from '@/types';
import { StorageManager } from './storage';
import { logger } from '@/utils/logger';

export class DataCollector {
  private static instance: DataCollector;
  private currentSession: GameSession | null = null;
  private eventQueue: BehavioralEvent[] = [];
  private storage: StorageManager;

  private constructor() {
    this.storage = StorageManager.getInstance();
  }

  static getInstance(): DataCollector {
    if (!DataCollector.instance) {
      DataCollector.instance = new DataCollector();
    }
    return DataCollector.instance;
  }

  /**
   * Start a new game session
   */
  startSession(gameId: string, userId: string | null = null): string {
    const sessionId = crypto.randomUUID();

    this.currentSession = {
      sessionId,
      gameId,
      userId,
      startTime: Date.now(),
      endTime: null,
      events: [],
      completed: false,
      rawScore: 0,
    };

    this.eventQueue = [];

    logger.info(`Started session ${sessionId}`, 'DataCollector', { gameId });

    return sessionId;
  }

  /**
   * Track a behavioral event
   */
  trackEvent(event: BehavioralEvent): void {
    if (!this.currentSession) {
      logger.error('Cannot track event - no active session', 'DataCollector', { event });
      return;
    }

    // Validate event has required fields
    if (!this.validateEvent(event)) {
      logger.error('Invalid event format', 'DataCollector', { event });
      return;
    }

    // Add timestamp if not provided
    if (!event.timestamp) {
      event.timestamp = Date.now();
    }

    // Add to current session
    this.currentSession.events.push(event);
    this.eventQueue.push(event);

    logger.debug('Event tracked', 'DataCollector', {
      sessionId: this.currentSession.sessionId,
      eventType: event.eventType,
      eventsCount: this.currentSession.events.length,
    });
  }

  /**
   * End current session and persist
   */
  async endSession(rawScore: number, completed: boolean = true): Promise<GameSession | null> {
    if (!this.currentSession) {
      logger.error('Cannot end session - no active session', 'DataCollector');
      return null;
    }

    this.currentSession.endTime = Date.now();
    this.currentSession.rawScore = rawScore;
    this.currentSession.completed = completed;

    try {
      await this.storage.saveSession(this.currentSession);
      logger.info('Session ended and saved', 'DataCollector', {
        sessionId: this.currentSession.sessionId,
        eventsCount: this.currentSession.events.length,
        rawScore,
        completed,
      });

      const session = this.currentSession;
      this.currentSession = null;
      this.eventQueue = [];

      return session;
    } catch (error) {
      logger.error('Failed to save session', 'DataCollector', { error });
      throw error;
    }
  }

  /**
   * Get current active session
   */
  getCurrentSession(): GameSession | null {
    return this.currentSession;
  }

  /**
   * Get events from current session
   */
  getSessionEvents(): BehavioralEvent[] {
    return this.currentSession?.events || [];
  }

  /**
   * Get session by ID from storage
   */
  async getSession(sessionId: string): Promise<GameSession | null> {
    const sessions = await this.storage.getAllSessions();
    return sessions.find((s) => s.sessionId === sessionId) || null;
  }

  /**
   * Validate event structure
   */
  private validateEvent(event: BehavioralEvent): boolean {
    return !!(
      event.gameId &&
      event.eventType &&
      event.data &&
      event.sessionId
    );
  }

  /**
   * Cancel current session without saving
   */
  cancelSession(): void {
    if (this.currentSession) {
      logger.warn('Session cancelled', 'DataCollector', {
        sessionId: this.currentSession.sessionId,
      });
      this.currentSession = null;
      this.eventQueue = [];
    }
  }

  /**
   * Get session statistics
   */
  getSessionStats(): {
    eventsCount: number;
    duration: number;
    isActive: boolean;
  } | null {
    if (!this.currentSession) {
      return null;
    }

    const duration = Date.now() - this.currentSession.startTime;

    return {
      eventsCount: this.currentSession.events.length,
      duration,
      isActive: this.currentSession.endTime === null,
    };
  }
}

