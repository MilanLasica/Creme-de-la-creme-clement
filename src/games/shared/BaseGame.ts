/**
 * BaseGame - Abstract base class for all behavioral games
 * Provides common functionality and error handling
 */

import Phaser from 'phaser';
import { GameConfig, BehavioralEvent } from '@/types';
import { DataCollector } from '@/services/dataCollector';
import { GameError, ErrorCode } from '@/types/errors.types';
import { logger } from '@/utils/logger';

export abstract class BaseGame extends Phaser.Scene {
  protected config!: GameConfig;
  protected sessionId!: string;
  protected dataCollector: DataCollector;
  protected startTime: number = 0;
  protected isGameComplete: boolean = false;

  constructor(key: string) {
    super({ key });
    this.dataCollector = DataCollector.getInstance();
  }

  /**
   * Initialize game with configuration
   */
  init(data?: { config: GameConfig; sessionId: string }): void {
    // Get config from registry or from data param
    if (data?.config && data?.sessionId) {
      this.config = data.config;
      this.sessionId = data.sessionId;
    } else {
      this.config = this.registry.get('gameConfig');
      this.sessionId = this.registry.get('sessionId');
    }
    
    if (!this.config || !this.sessionId) {
      throw new Error('Game configuration or session ID not provided');
    }
    
    logger.info(`Game initialized: ${this.config.gameId}`, 'BaseGame');
  }

  /**
   * Create - Called by Phaser after init
   * Wraps setupGame with error handling
   */
  create(): void {
    try {
      this.startTime = Date.now();
      this.setupGame();
    } catch (error) {
      this.handleGameError(error as Error, 'create');
    }
  }

  /**
   * Update - Called every frame by Phaser
   * Wraps updateGame with error handling
   */
  update(time: number, delta: number): void {
    try {
      if (!this.isGameComplete) {
        this.updateGame(time, delta);
      }
    } catch (error) {
      this.handleGameError(error as Error, 'update');
    }
  }

  /**
   * Emit a behavioral event to the data collector
   */
  protected emitEvent(eventType: string, data: Record<string, unknown>): void {
    const event: BehavioralEvent = {
      gameId: this.config.gameId,
      timestamp: Date.now(),
      eventType,
      data,
      sessionId: this.sessionId,
      gameState: this.getGameState(),
    };

    this.dataCollector.trackEvent(event);
  }

  /**
   * Complete the game
   */
  protected completeGame(score: number): void {
    this.isGameComplete = true;

    this.emitEvent('game_completed', {
      finalScore: score,
      duration: Date.now() - this.startTime,
    });

    logger.info(`Game completed: ${this.config.gameId}`, 'BaseGame', {
      score,
      sessionId: this.sessionId,
    });

    // Emit event for React to handle
    this.events.emit('game-complete', { score, sessionId: this.sessionId });
  }

  /**
   * Handle game errors gracefully
   */
  protected handleGameError(error: Error, context: string): void {
    logger.error(`Game error in ${context}`, 'BaseGame', { error, gameId: this.config.gameId });

    const gameError = new GameError(
      ErrorCode.GAME_CRASHED,
      `Game crashed in ${context}: ${error.message}`,
      { context, originalError: error.message }
    );

    // Emit error event for UI to handle
    this.events.emit('game-error', gameError);

    // Attempt graceful shutdown
    this.scene.pause();
  }

  /**
   * Get current game state for event tracking
   */
  protected abstract getGameState(): Record<string, unknown>;

  /**
   * Setup game - implemented by subclasses
   */
  protected abstract setupGame(): void;

  /**
   * Update game - implemented by subclasses
   */
  protected abstract updateGame(time: number, delta: number): void;
}

