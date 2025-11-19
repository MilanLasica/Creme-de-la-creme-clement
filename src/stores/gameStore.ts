/**
 * Game Store - Zustand store for active game state
 */

import { create } from 'zustand';
import { GameSession } from '@/types';

interface GameState {
  currentSession: GameSession | null;
  isPlaying: boolean;
  isPaused: boolean;

  // Actions
  startGame: (session: GameSession) => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  currentSession: null,
  isPlaying: false,
  isPaused: false,

  startGame: (session) => {
    set({
      currentSession: session,
      isPlaying: true,
      isPaused: false,
    });
  },

  pauseGame: () => {
    set({ isPaused: true });
  },

  resumeGame: () => {
    set({ isPaused: false });
  },

  endGame: () => {
    set({
      currentSession: null,
      isPlaying: false,
      isPaused: false,
    });
  },
}));

