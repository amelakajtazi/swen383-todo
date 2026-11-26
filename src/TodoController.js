// src/TodoController.js
// Receives every UI event, asks TodoService to do the work, then tells the renderer to redraw.
export class TodoController {
  constructor(todoService, todoRenderer) {
    this.todoService = todoService;
    this.todoRenderer = todoRenderer;

    // Hand the renderer two functions to call for Done and Delete.
    // The renderer never learns what a controller is.
    this.todoRenderer.bindActions({
      onToggle: (id) => this.toggleTask(id),
      onDelete: (id) => this.deleteTask(id),
    });
  }

  start() {
    this.todoRenderer.render(this.todoService);
  }

  addTask(description) {
    const newId = this.todoService.addTask(description);
    if (newId) {
      this.todoRenderer.render(this.todoService, newId);
    }
    return newId;
  }

  addUrgentTask(description) {
    const newId = this.todoService.addUrgentTask(description);
    if (newId) {
      this.todoRenderer.render(this.todoService, newId);
    }
    return newId;
  }

  toggleTask(id) {
    this.todoService.toggleComplete(id);
    this.todoRenderer.render(this.todoService);
  }

  deleteTask(id) {
    this.todoService.deleteTask(id);
    this.todoRenderer.render(this.todoService);
  }
}