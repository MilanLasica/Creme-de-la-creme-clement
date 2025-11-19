/**
 * User Store - Zustand store for user profile and state
 */

import { create } from 'zustand';
import { UserProfile, TraitScore } from '@/types';
import { StorageManager } from '@/services/storage';

interface UserState {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  loadProfile: () => Promise<void>;
  updateProfile: (profile: UserProfile) => void;
  addTraitScore: (score: TraitScore) => void;
  clearData: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  profile: null,
  isLoading: false,
  error: null,

  loadProfile: async () => {
    set({ isLoading: true, error: null });
    try {
      const storageManager = StorageManager.getInstance();
      const profile = await storageManager.getProfile();
      set({ profile, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load profile',
        isLoading: false,
      });
    }
  },

  updateProfile: (profile) => {
    set({ profile });
    const storageManager = StorageManager.getInstance();
    storageManager.updateProfile(profile).catch((error) => {
      set({ error: error instanceof Error ? error.message : 'Failed to update profile' });
    });
  },

  addTraitScore: (score) => {
    const { profile } = get();
    if (profile) {
      profile.traitScores.set(score.traitId, score);
      get().updateProfile(profile);
    }
  },

  clearData: () => {
    const storageManager = StorageManager.getInstance();
    storageManager.clearAllData();
    set({ profile: null, error: null });
  },
}));

