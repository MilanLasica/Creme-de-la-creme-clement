/**
 * StorageManager - Abstract data persistence layer
 * Uses localStorage for MVP, designed for future backend sync
 */

import { GameSession, UserProfile, TraitScore } from '@/types';
import { StorageError, ErrorCode } from '@/types/errors.types';

export class StorageManager {
  private static instance: StorageManager;
  private readonly STORAGE_KEYS = {
    PROFILE: 'bg_user_profile',
    SESSIONS: 'bg_sessions',
  };

  private constructor() {}

  static getInstance(): StorageManager {
    if (!StorageManager.instance) {
      StorageManager.instance = new StorageManager();
    }
    return StorageManager.instance;
  }

  async getProfile(): Promise<UserProfile> {
    try {
      const data = localStorage.getItem(this.STORAGE_KEYS.PROFILE);
      if (!data) {
        return this.createDefaultProfile();
      }

      const parsed = JSON.parse(data);
      // Convert traitScores from object to Map
      parsed.traitScores = new Map(Object.entries(parsed.traitScores || {}));
      return parsed as UserProfile;
    } catch (error) {
      throw new StorageError(
        ErrorCode.STORAGE_READ_FAILED,
        'Failed to read user profile from storage',
        { originalError: error }
      );
    }
  }

  async updateProfile(profile: UserProfile): Promise<void> {
    try {
      profile.lastUpdated = Date.now();

      // Convert Map to object for JSON serialization
      const serializable = {
        ...profile,
        traitScores: Object.fromEntries(profile.traitScores),
      };

      localStorage.setItem(this.STORAGE_KEYS.PROFILE, JSON.stringify(serializable));
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        throw new StorageError(
          ErrorCode.STORAGE_QUOTA_EXCEEDED,
          'Storage quota exceeded. Please export and clear old data.',
          { profileSize: JSON.stringify(profile).length }
        );
      }

      throw new StorageError(
        ErrorCode.STORAGE_WRITE_FAILED,
        'Failed to save user profile to storage',
        { originalError: error }
      );
    }
  }

  async saveSession(session: GameSession): Promise<void> {
    try {
      const sessions = await this.getAllSessions();
      sessions.push(session);

      const data = JSON.stringify(sessions);
      localStorage.setItem(this.STORAGE_KEYS.SESSIONS, data);

      // Also update profile with this session
      const profile = await this.getProfile();
      if (!profile.sessionHistory.includes(session.sessionId)) {
        profile.sessionHistory.push(session.sessionId);
      }
      if (session.completed && !profile.completedGames.includes(session.gameId)) {
        profile.completedGames.push(session.gameId);
      }
      await this.updateProfile(profile);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        const sessions = await this.getAllSessions();
        throw new StorageError(
          ErrorCode.STORAGE_QUOTA_EXCEEDED,
          'Storage quota exceeded. Please export and clear old data.',
          { currentSessions: sessions.length }
        );
      }

      throw new StorageError(
        ErrorCode.STORAGE_WRITE_FAILED,
        'Failed to save session to storage',
        { originalError: error }
      );
    }
  }

  async getAllSessions(): Promise<GameSession[]> {
    try {
      const data = localStorage.getItem(this.STORAGE_KEYS.SESSIONS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      throw new StorageError(
        ErrorCode.STORAGE_READ_FAILED,
        'Failed to read sessions from storage',
        { originalError: error }
      );
    }
  }

  async getSessionsByGame(gameId: string): Promise<GameSession[]> {
    const allSessions = await this.getAllSessions();
    return allSessions.filter((s) => s.gameId === gameId);
  }

  async saveTraitScore(score: TraitScore): Promise<void> {
    try {
      const profile = await this.getProfile();
      profile.traitScores.set(score.traitId, score);
      await this.updateProfile(profile);
    } catch (error) {
      throw new StorageError(
        ErrorCode.STORAGE_WRITE_FAILED,
        'Failed to save trait score',
        { traitId: score.traitId, originalError: error }
      );
    }
  }

  async clearAllData(): Promise<void> {
    localStorage.removeItem(this.STORAGE_KEYS.PROFILE);
    localStorage.removeItem(this.STORAGE_KEYS.SESSIONS);
  }

  private createDefaultProfile(): UserProfile {
    return {
      userId: crypto.randomUUID(),
      createdAt: Date.now(),
      lastUpdated: Date.now(),
      traitScores: new Map(),
      sessionHistory: [],
      completedGames: [],
    };
  }

  // Utility: Get storage usage
  getStorageInfo(): { used: number; available: number; percentage: number } {
    let used = 0;
    for (const key in localStorage) {
      if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
        used += localStorage[key].length + key.length;
      }
    }

    const available = 5 * 1024 * 1024; // ~5MB typical limit
    const percentage = (used / available) * 100;

    return { used, available, percentage };
  }
}

