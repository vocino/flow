/**
 * Timer display component - large, readable timer
 */

import type { SessionType } from './types';

export class TimerDisplay {
  private container: HTMLElement;
  private timeElement: HTMLElement;
  private labelElement: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;
    this.render();
  }

  private render(): void {
    this.container.innerHTML = `
      <div class="text-center">
        <div id="timer-label" class="text-text-secondary text-lg font-medium mb-4">
          Ready to focus
        </div>
        <div id="timer-time" class="text-brand text-8xl font-bold font-mono tracking-tight">
          25:00
        </div>
      </div>
    `;

    this.timeElement = this.container.querySelector('#timer-time')!;
    this.labelElement = this.container.querySelector('#timer-label')!;
  }

  /**
   * Update the displayed time
   */
  updateTime(seconds: number): void {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const timeString = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    this.timeElement.textContent = timeString;
  }

  /**
   * Update the label based on session type
   */
  updateLabel(sessionType: SessionType | null, state: string): void {
    if (state === 'idle') {
      this.labelElement.textContent = 'Ready to focus';
      this.labelElement.className = 'text-text-secondary text-lg font-medium mb-4';
    } else if (state === 'running' || state === 'paused') {
      const label = sessionType === 'focus' ? 'Focus' : 'Break';
      const stateText = state === 'paused' ? ' (Paused)' : '';
      this.labelElement.textContent = `${label}${stateText}`;
      this.labelElement.className = sessionType === 'focus' 
        ? 'text-brand text-lg font-medium mb-4'
        : 'text-accent-blue text-lg font-medium mb-4';
    } else if (state === 'completed') {
      this.labelElement.textContent = sessionType === 'focus' ? 'Focus complete!' : 'Break complete!';
      this.labelElement.className = 'text-success text-lg font-medium mb-4';
    }
  }

  /**
   * Reset to initial state with default focus time
   */
  reset(defaultMinutes: number = 25): void {
    this.updateTime(defaultMinutes * 60);
    this.updateLabel(null, 'idle');
  }
}
