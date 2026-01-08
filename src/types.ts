/**
 * Type definitions for Flow app
 */

export type SessionType = 'focus' | 'break';

export interface Preferences {
  defaultFocusMinutes: number;
  defaultBreakMinutes: number;
  soundOn: boolean;
  notificationsOn: boolean;
}

export interface ActiveSession {
  type: SessionType;
  startedAt: number; // timestamp
  durationMin: number;
  task: string | null;
}

export interface HistoryEntry {
  date: string; // ISO date string
  minutesFocused: number;
  sessionsCompleted: number;
}
