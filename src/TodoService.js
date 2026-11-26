// src/TodoService.js
// TodoService: owns the tasks and the rules for changing them.
// Knows nothing about the page and nothing about localStorage.
import { TaskBuilder } from './TaskBuilder.js';
import { stateOf } from './TaskState.js';

export class TodoService {
  constructor(storage) {
    this.storage = storage;           // given to it, not created here (DIP)
    this.tasks = this.storage.load();
    this.observers = [];              // Observer: who wants to hear about changes
  }

  // Observer: register something that wants to hear about changes.
  subscribe(observer) {
    this.observers.push(observer);
  }

  // Observer: tell every subscriber the list changed.
  notify() {
    for (const observer of this.observers) {
      observer.update(this.tasks);
    }
  }

  // Strategy: choose how the list is sorted.
  setSortStrategy(strategy) {
    this.sortStrategy = strategy;
    this.applySort();
    this.notify();
  }

  applySort() {
    if (this.sortStrategy) {
      this.sortStrategy.sort(this.tasks);
    }
  }

  addTask(description) {
    const trimmed = this.validate(description);
    if (!trimmed) return null;

    const task = new TaskBuilder(trimmed).build();
    return this.store(task);
  }

  addUrgentTask(description) {
    const trimmed = this.validate(description);
    if (!trimmed) return null;

    const task = new TaskBuilder(trimmed)
      .setPriority('high')
      .addLabel('URGENT')
      .build();
    return this.store(task);
  }

  validate(description) {
    const trimmed = description.trim();
    if (trimmed.length < 3) {
      alert('Task needs at least a few characters.');
      return null;
    }

    if (this.tasks.length >= 20) {
      console.warn('This list is getting long - consider clearing completed tasks.');
    }

    return trimmed;
  }

  store(task) {
    this.tasks.push(task);
    this.applySort();                 // keep the chosen order
    this.storage.save(this.tasks);
    this.notify();
    return task.id;
  }

  toggleComplete(id) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return;
    stateOf(task).next(task);         // State: the task's phase decides what comes next
    this.storage.save(this.tasks);
    this.notify();
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.storage.save(this.tasks);
    this.notify();
  }

  // Information Expert: TodoService holds the tasks, so it does the counting.
  getWorkloadSummary() {
    let done = 0;
    let urgent = 0;
    let normal = 0;

    for (const task of this.tasks) {
      if (task.completed) {
        done++;
      } else if (task.priority === 'high') {
        urgent++;
      } else {
        normal++;
      }
    }

    return `${done}/${this.tasks.length} done - ${urgent} urgent, ${normal} normal remaining`;
  }
}