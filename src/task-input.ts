/**
 * Task input/display component
 * Allows setting and displaying the current session task
 */

export interface TaskInputCallbacks {
  onTaskChange?: (task: string | null) => void;
}

export class TaskInput {
  private container: HTMLElement;
  private callbacks: TaskInputCallbacks = {};
  private inputElement: HTMLInputElement | null = null;
  private displayElement: HTMLElement | null = null;
  private editButton: HTMLElement | null = null;
  private isEditing: boolean = false;
  private currentTask: string | null = null;

  constructor(container: HTMLElement, callbacks?: TaskInputCallbacks) {
    this.container = container;
    if (callbacks) {
      this.callbacks = callbacks;
    }
    this.render();
  }

  private render(): void {
    this.container.innerHTML = `
      <div class="w-full">
        <!-- Display mode -->
        <div id="task-display" class="hidden">
          <div class="flex items-center justify-center gap-3">
            <div id="task-text" class="text-text-primary text-lg font-medium text-center flex-1">
              What are you focusing on?
            </div>
            <button id="task-edit" class="text-text-secondary hover:text-brand text-sm font-medium">
              Edit
            </button>
          </div>
        </div>
        
        <!-- Edit mode -->
        <div id="task-edit-container" class="w-full">
          <input
            id="task-input"
            type="text"
            placeholder="What are you focusing on?"
            class="w-full"
            maxlength="100"
          />
        </div>
      </div>
    `;

    this.inputElement = this.container.querySelector('#task-input') as HTMLInputElement;
    this.displayElement = this.container.querySelector('#task-display');
    this.editButton = this.container.querySelector('#task-edit');

    // Event listeners
    this.inputElement?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.saveTask();
      } else if (e.key === 'Escape') {
        this.cancelEdit();
      }
    });

    this.inputElement?.addEventListener('blur', () => {
      // Small delay to allow click events to fire first
      setTimeout(() => {
        // Save on blur if there's content
        if (this.inputElement?.value.trim()) {
          this.saveTask();
        } else if (this.isEditing) {
          this.cancelEdit();
        }
      }, 150);
    });

    this.editButton?.addEventListener('click', (e) => {
      e.preventDefault();
      this.startEdit();
    });

    // Start in edit mode if no task
    if (!this.currentTask) {
      this.startEdit();
    } else {
      this.updateDisplay();
    }
  }

  /**
   * Set the current task
   */
  setTask(task: string | null): void {
    this.currentTask = task;
    this.updateDisplay();
  }

  /**
   * Get the current task
   */
  getTask(): string | null {
    return this.currentTask;
  }

  /**
   * Start editing the task
   */
  private startEdit(): void {
    this.isEditing = true;
    this.displayElement?.classList.add('hidden');
    this.inputElement?.classList.remove('hidden');
    this.inputElement?.focus();
    if (this.currentTask) {
      this.inputElement!.value = this.currentTask;
    } else {
      this.inputElement!.value = '';
    }
    // Select all text for easy replacement
    this.inputElement?.select();
  }

  /**
   * Save the task and exit edit mode
   */
  private saveTask(): void {
    const taskValue = this.inputElement?.value.trim() || null;
    this.currentTask = taskValue;
    this.isEditing = false;
    this.updateDisplay();
    this.callbacks.onTaskChange?.(taskValue);
  }

  /**
   * Cancel editing and revert to display mode
   */
  private cancelEdit(): void {
    this.isEditing = false;
    this.updateDisplay();
  }

  /**
   * Update the display based on current state
   */
  private updateDisplay(): void {
    if (this.isEditing) {
      this.displayElement?.classList.add('hidden');
      const editContainer = this.container.querySelector('#task-edit-container');
      editContainer?.classList.remove('hidden');
    } else {
      this.displayElement?.classList.remove('hidden');
      const editContainer = this.container.querySelector('#task-edit-container');
      editContainer?.classList.add('hidden');
      
      const taskTextElement = this.container.querySelector('#task-text');
      if (this.currentTask) {
        taskTextElement!.textContent = this.currentTask;
        taskTextElement!.className = 'text-text-primary text-lg font-medium text-center flex-1';
      } else {
        taskTextElement!.textContent = 'What are you focusing on?';
        taskTextElement!.className = 'text-text-muted text-lg font-medium text-center flex-1 italic';
      }
    }
  }

  /**
   * Show/hide the task input based on session state
   */
  setVisible(visible: boolean): void {
    if (visible) {
      this.container.classList.remove('hidden');
    } else {
      this.container.classList.add('hidden');
    }
  }
}
