/**
 * Core TypeScript interfaces for behavioral assessment system
 * Based on architecture document data models
 */

// Trait IDs from brainstorming session
export type TraitId =
  | 'impulsivity'
  | 'competence'
  | 'stress_vulnerability'
  | 'openness_to_feelings'
  | 'straightforwardness'
  | 'warmth'
  | 'positive_emotions'
  | 'angry_hostility'
  | 'anxiety'
  | 'depression';

// Behavioral Event - single action during gameplay
export interface BehavioralEvent {
  gameId: string;
  timestamp: number;
  eventType: string;
  data: Record<string, unknown>;
  sessionId: string;
  gameState?: Record<string, unknown>;
}

// Game Session - single playthrough of a game
export interface GameSession {
  sessionId: string;
  gameId: string;
  userId: string | null;
  startTime: number;
  endTime: number | null;
  events: BehavioralEvent[];
  completed: boolean;
  rawScore: number;
  metadata?: Record<string, unknown>;
}

// Trait Score - computed score for a behavioral trait
export interface TraitScore {
  traitId: TraitId;
  score: number; // 0-100
  confidence: number; // 0-1
  metrics: Record<string, number>;
  sessionId: string;
  computedAt: number;
}

// User Profile - aggregated behavioral profile
export interface UserProfile {
  userId: string;
  createdAt: number;
  lastUpdated: number;
  traitScores: Map<TraitId, TraitScore>;
  sessionHistory: string[];
  completedGames: string[];
}

// Scoring Configuration
export interface ScoringConfig {
  metrics: Array<{
    name: string;
    weight: number;
    calculator: string; // Function name to calculate metric
  }>;
}

// Game Configuration
export interface GameConfig {
  gameId: string;
  displayName: string;
  traitId: TraitId;
  duration: number; // milliseconds
  description: string;
  instructions: string;
  scoringConfig: ScoringConfig;
}

