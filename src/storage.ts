/**
 * localStorage utilities for Flow app
 */

import type { Preferences, ActiveSession, HistoryEntry } from './types';

const STORAGE_KEYS = {
  PREFERENCES: 'flow_preferences',
  ACTIVE_SESSION: 'flow_active_session',
  HISTORY: 'flow_history',
} as const;

export class Storage {
  // Preferences
  static getPreferences(): Preferences {
    const stored = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
    if (stored) {
      return JSON.parse(stored);
    }
    // Default preferences
    return {
      defaultFocusMinutes: 25,
      defaultBreakMinutes: 5,
      soundOn: false,
      notificationsOn: false,
    };
  }

  static savePreferences(prefs: Preferences): void {
    localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(prefs));
  }

  // Active Session
  static getActiveSession(): ActiveSession | null {
    const stored = localStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION);
    return stored ? JSON.parse(stored) : null;
  }

  static saveActiveSession(session: ActiveSession | null): void {
    if (session) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(session));
    } else {
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
    }
  }

  // History (for future use)
  static getHistory(): HistoryEntry[] {
    const stored = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return stored ? JSON.parse(stored) : [];
  }

  static saveHistory(history: HistoryEntry[]): void {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  }
}
