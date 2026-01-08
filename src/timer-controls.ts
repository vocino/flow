/**
 * Timer controls component - Start, Done, +5, Break, Stop buttons
 */

import type { TimerState, SessionType } from './types';

export interface TimerControlsCallbacks {
  onStart?: () => void;
  onDone?: () => void;
  onAddFive?: () => void;
  onBreak?: () => void;
  onStop?: () => void;
}

export class TimerControls {
  private container: HTMLElement;
  private callbacks: TimerControlsCallbacks = {};
  private startButton: HTMLElement | null = null;
  private doneButton: HTMLElement | null = null;
  private addFiveButton: HTMLElement | null = null;
  private breakButton: HTMLElement | null = null;
  private stopButton: HTMLElement | null = null;

  constructor(container: HTMLElement, callbacks?: TimerControlsCallbacks) {
    this.container = container;
    if (callbacks) {
      this.callbacks = callbacks;
    }
    this.render();
  }

  private render(): void {
    this.container.innerHTML = `
      <div class="flex flex-col gap-3 items-center">
        <div class="flex gap-3">
          <button id="btn-start" class="btn-primary">
            Start
          </button>
          <button id="btn-break" class="btn-secondary">
            Break
          </button>
        </div>
        <div class="flex gap-3">
          <button id="btn-done" class="btn-secondary" style="display: none;">
            Done
          </button>
          <button id="btn-add-five" class="btn-secondary" style="display: none;">
            +5
          </button>
          <button id="btn-stop" class="btn-destructive" style="display: none;">
            Stop
          </button>
        </div>
      </div>
    `;

    // Get button references
    this.startButton = this.container.querySelector('#btn-start');
    this.doneButton = this.container.querySelector('#btn-done');
    this.addFiveButton = this.container.querySelector('#btn-add-five');
    this.breakButton = this.container.querySelector('#btn-break');
    this.stopButton = this.container.querySelector('#btn-stop');

    // Attach event listeners
    this.startButton?.addEventListener('click', () => this.callbacks.onStart?.());
    this.doneButton?.addEventListener('click', () => this.callbacks.onDone?.());
    this.addFiveButton?.addEventListener('click', () => this.callbacks.onAddFive?.());
    this.breakButton?.addEventListener('click', () => this.callbacks.onBreak?.());
    this.stopButton?.addEventListener('click', () => this.callbacks.onStop?.());
  }

  /**
   * Update button visibility based on timer state
   */
  updateState(state: TimerState, sessionType: SessionType | null): void {
    if (!this.startButton || !this.doneButton || !this.addFiveButton || 
        !this.breakButton || !this.stopButton) return;

    // Hide all buttons first
    this.startButton.style.display = 'none';
    this.doneButton.style.display = 'none';
    this.addFiveButton.style.display = 'none';
    this.breakButton.style.display = 'none';
    this.stopButton.style.display = 'none';

    if (state === 'idle') {
      // Show: Start, Break
      this.startButton.style.display = 'block';
      this.breakButton.style.display = 'block';
    } else if (state === 'running' || state === 'paused') {
      // Show: Done, +5, Break, Stop
      this.doneButton.style.display = 'block';
      this.addFiveButton.style.display = 'block';
      this.breakButton.style.display = 'block';
      this.stopButton.style.display = 'block';
      
      // Update Break button text based on session type
      if (sessionType === 'focus') {
        this.breakButton.textContent = 'Break';
      } else {
        this.breakButton.textContent = 'Focus';
      }
    } else if (state === 'completed') {
      // Show: Break (to start break), Stop
      this.breakButton.style.display = 'block';
      this.stopButton.style.display = 'block';
      
      // Update Break button text
      if (sessionType === 'focus') {
        this.breakButton.textContent = 'Break';
      } else {
        this.breakButton.textContent = 'Focus';
      }
    }
  }
}
