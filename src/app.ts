/**
 * Main App class
 * Handles the overall application state and initialization
 */

import { Timer, type TimerState } from './timer';
import { TimerDisplay } from './timer-display';
import { TimerControls } from './timer-controls';
import { TaskInput } from './task-input';
import { Storage } from './storage';

export class App {
  private container: HTMLElement;
  private timer: Timer;
  private timerDisplay: TimerDisplay | null = null;
  private timerControls: TimerControls | null = null;
  private taskInput: TaskInput | null = null;
  private displayContainer: HTMLElement | null = null;
  private controlsContainer: HTMLElement | null = null;
  private taskContainer: HTMLElement | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
    
    // Initialize timer with callbacks
    this.timer = new Timer({
      onTick: (remainingSeconds) => {
        this.timerDisplay?.updateTime(remainingSeconds);
      },
      onComplete: () => {
        this.handleTimerComplete();
      },
      onStateChange: (state) => {
        this.handleStateChange(state);
      },
    });
    
    this.init();
  }

  private init(): void {
    this.render();
    this.setupComponents();
  }

  private render(): void {
    this.container.innerHTML = `
      <div class="min-h-screen flex flex-col items-center justify-center px-4 py-8">
        <div class="w-full max-w-2xl">
          <h1 class="text-3xl font-bold text-brand mb-12 text-center">Flow</h1>
          
          <!-- Task Input -->
          <div id="task-input" class="mb-8"></div>
          
          <!-- Timer Display -->
          <div id="timer-display" class="mb-12"></div>
          
          <!-- Timer Controls -->
          <div id="timer-controls" class="mb-8"></div>
        </div>
      </div>
    `;

    this.taskContainer = this.container.querySelector('#task-input');
    this.displayContainer = this.container.querySelector('#timer-display');
    this.controlsContainer = this.container.querySelector('#timer-controls');
  }

  private setupComponents(): void {
    if (!this.displayContainer || !this.controlsContainer || !this.taskContainer) return;

    // Initialize task input
    this.taskInput = new TaskInput(this.taskContainer, {
      onTaskChange: (task) => {
        this.timer.setTask(task);
        this.updateUI();
      },
    });

    // Initialize timer display
    this.timerDisplay = new TimerDisplay(this.displayContainer);
    
    // Initialize timer controls with callbacks
    this.timerControls = new TimerControls(this.controlsContainer, {
      onStart: () => {
        this.timer.startFocus();
        this.updateUI();
      },
      onDone: () => {
        this.timer.done();
        this.updateUI();
      },
      onAddFive: () => {
        this.timer.addFiveMinutes();
        this.updateUI();
      },
      onBreak: () => {
        const currentType = this.timer.getSessionType();
        if (currentType === 'focus' || this.timer.getState() === 'idle' || this.timer.getState() === 'completed') {
          this.timer.startBreak();
        } else {
          this.timer.startFocus();
        }
        this.updateUI();
      },
      onStop: () => {
        this.timer.stop();
        this.updateUI();
      },
    });

    // Load task from timer if session exists
    const currentTask = this.timer.getTask();
    if (currentTask) {
      this.taskInput.setTask(currentTask);
    }

    // Initial UI update
    this.updateUI();
  }

  private updateUI(): void {
    const state = this.timer.getState();
    const sessionType = this.timer.getSessionType();
    const remainingSeconds = this.timer.getRemainingSeconds();

    // Update display
    if (state === 'idle') {
      // Show default focus time when idle
      const prefs = Storage.getPreferences();
      this.timerDisplay?.updateTime(prefs.defaultFocusMinutes * 60);
    } else {
      this.timerDisplay?.updateTime(remainingSeconds);
    }
    this.timerDisplay?.updateLabel(sessionType, state);

    // Update controls
    this.timerControls?.updateState(state, sessionType);

    // Update task input visibility
    // Show task input for focus sessions, hide for breaks
    if (sessionType === 'focus' || state === 'idle' || state === 'completed') {
      this.taskInput?.setVisible(true);
    } else {
      // Hide task input during breaks
      this.taskInput?.setVisible(false);
    }

    // Sync task from timer (in case it was loaded from storage)
    const timerTask = this.timer.getTask();
    if (timerTask !== this.taskInput?.getTask()) {
      this.taskInput?.setTask(timerTask);
    }
  }

  private handleTimerComplete(): void {
    // Timer completed - update UI
    this.updateUI();
    
    // Show notification if enabled
    const prefs = Storage.getPreferences();
    if (prefs.notificationsOn) {
      const sessionType = this.timer.getSessionType();
      const message = sessionType === 'focus' 
        ? 'Focus session complete! Time for a break.' 
        : 'Break complete! Ready to focus.';
      
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Flow', { body: message });
      }
    }
  }

  private handleStateChange(state: TimerState): void {
    this.updateUI();
  }
}
