/**
 * Timer state management and countdown logic
 */

import type { SessionType, ActiveSession, Preferences } from './types';
import { Storage } from './storage';

export type TimerState = 'idle' | 'running' | 'paused' | 'completed';

export interface TimerCallbacks {
  onTick?: (remainingSeconds: number) => void;
  onComplete?: () => void;
  onStateChange?: (state: TimerState) => void;
}

export class Timer {
  private state: TimerState = 'idle';
  private sessionType: SessionType | null = null;
  private totalSeconds: number = 0;
  private remainingSeconds: number = 0;
  private intervalId: number | null = null;
  private startTime: number = 0;
  private pausedAt: number = 0;
  private callbacks: TimerCallbacks = {};
  private currentTask: string | null = null;

  constructor(callbacks?: TimerCallbacks) {
    if (callbacks) {
      this.callbacks = callbacks;
    }
    this.loadSession();
  }

  /**
   * Start a new focus session
   */
  startFocus(durationMinutes?: number): void {
    const prefs = Storage.getPreferences();
    const minutes = durationMinutes ?? prefs.defaultFocusMinutes;
    this.startSession('focus', minutes * 60);
  }

  /**
   * Start a new break session
   */
  startBreak(durationMinutes?: number): void {
    const prefs = Storage.getPreferences();
    const minutes = durationMinutes ?? prefs.defaultBreakMinutes;
    this.startSession('break', minutes * 60);
  }

  /**
   * Start a session with specified type and duration
   */
  private startSession(type: SessionType, durationSeconds: number): void {
    this.stop();
    this.sessionType = type;
    this.totalSeconds = durationSeconds;
    this.remainingSeconds = durationSeconds;
    this.startTime = Date.now();
    this.state = 'running';
    
    this.saveSession();
    this.startInterval();
    this.callbacks.onStateChange?.(this.state);
  }

  /**
   * Resume a paused session
   */
  resume(): void {
    if (this.state !== 'paused' || !this.sessionType) return;
    
    // Adjust start time to account for paused duration
    const pausedDuration = Date.now() - this.pausedAt;
    this.startTime += pausedDuration;
    
    this.state = 'running';
    this.startInterval();
    this.saveSession();
    this.callbacks.onStateChange?.(this.state);
  }

  /**
   * Pause the current session
   */
  pause(): void {
    if (this.state !== 'running') return;
    
    this.pausedAt = Date.now();
    this.stopInterval();
    this.state = 'paused';
    this.saveSession();
    this.callbacks.onStateChange?.(this.state);
  }

  /**
   * Stop the timer completely
   */
  stop(): void {
    this.stopInterval();
    this.state = 'idle';
    this.sessionType = null;
    this.totalSeconds = 0;
    this.remainingSeconds = 0;
    this.startTime = 0;
    this.pausedAt = 0;
    this.currentTask = null;
    Storage.saveActiveSession(null);
    this.callbacks.onStateChange?.(this.state);
  }

  /**
   * Add 5 minutes to the current session
   */
  addFiveMinutes(): void {
    if (this.state === 'idle' || !this.sessionType) return;
    
    this.remainingSeconds += 5 * 60;
    this.totalSeconds += 5 * 60;
    this.saveSession();
    this.callbacks.onTick?.(this.remainingSeconds);
  }

  /**
   * Mark session as done (completed)
   */
  done(): void {
    if (this.state === 'idle') return;
    
    this.stopInterval();
    this.state = 'completed';
    this.remainingSeconds = 0;
    this.saveSession();
    this.callbacks.onComplete?.();
    this.callbacks.onStateChange?.(this.state);
  }

  /**
   * Start the countdown interval
   */
  private startInterval(): void {
    this.stopInterval();
    
    this.intervalId = window.setInterval(() => {
      if (!this.sessionType) return;
      
      const now = Date.now();
      const elapsed = Math.floor((now - this.startTime) / 1000);
      this.remainingSeconds = Math.max(0, this.totalSeconds - elapsed);
      
      this.callbacks.onTick?.(this.remainingSeconds);
      
      if (this.remainingSeconds <= 0) {
        this.complete();
      }
    }, 100);
  }

  /**
   * Stop the countdown interval
   */
  private stopInterval(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Handle timer completion
   */
  private complete(): void {
    this.stopInterval();
    this.state = 'completed';
    this.remainingSeconds = 0;
    this.saveSession();
    this.callbacks.onComplete?.();
    this.callbacks.onStateChange?.(this.state);
  }

  /**
   * Save current session to storage
   */
  private saveSession(): void {
    if (!this.sessionType || this.state === 'idle') {
      Storage.saveActiveSession(null);
      return;
    }

    const session: ActiveSession = {
      type: this.sessionType,
      startedAt: this.startTime,
      durationMin: Math.ceil(this.totalSeconds / 60),
      task: this.currentTask,
    };
    
    Storage.saveActiveSession(session);
  }

  /**
   * Load and resume session from storage
   */
  private loadSession(): void {
    const session = Storage.getActiveSession();
    if (!session) return;

    this.sessionType = session.type;
    this.totalSeconds = session.durationMin * 60;
    this.startTime = session.startedAt;
    this.currentTask = session.task || null;
    
    // Calculate remaining time
    const now = Date.now();
    const elapsed = Math.floor((now - this.startTime) / 1000);
    this.remainingSeconds = Math.max(0, this.totalSeconds - elapsed);

    if (this.remainingSeconds > 0) {
      // Session is still active, resume it
      this.state = 'running';
      this.startInterval();
      this.callbacks.onStateChange?.(this.state);
      this.callbacks.onTick?.(this.remainingSeconds);
    } else {
      // Session expired, clean up
      this.stop();
    }
  }

  // Getters
  getState(): TimerState {
    return this.state;
  }

  getSessionType(): SessionType | null {
    return this.sessionType;
  }

  getRemainingSeconds(): number {
    return this.remainingSeconds;
  }

  getTotalSeconds(): number {
    return this.totalSeconds;
  }

  /**
   * Set the current task
   */
  setTask(task: string | null): void {
    this.currentTask = task;
    this.saveSession();
  }

  /**
   * Get the current task
   */
  getTask(): string | null {
    return this.currentTask;
  }

  /**
   * Format seconds to MM:SS
   */
  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}
