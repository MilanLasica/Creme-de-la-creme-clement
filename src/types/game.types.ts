/**
 * Game-specific types for Phaser integration
 */

import { GameConfig } from './behavioral.types';

// Base interface all games must implement
export interface IBehavioralGame {
  init(config: GameConfig): void;
  emitEvent(event: BehavioralEvent): void;
  calculateScore(): number;
}

// Game state for tracking
export interface GameState {
  isPaused: boolean;
  isComplete: boolean;
  progress: number; // 0-100
  currentPhase?: string;
}

// Event types for behavioral tracking
export type BehavioralEventType =
  | 'decision'
  | 'interaction'
  | 'error'
  | 'completion'
  | 'milestone';

import { BehavioralEvent } from './behavioral.types';

