# Code Smells in the Todo App

## 1. God Object, src/todo.js
**Where:** src/todo.js, lines 2-121 (class TodoManager)
**Smell:** God Object. It stores tasks, validates input,
writes to localStorage and renders the list into the DOM.
**Cost:** Four unrelated reasons to change this file. Adding a
second storage option means editing the same class that owns
validation, so a storage bug can break validation.
**Not yet fixing:** noted for Week 3.

## 2. Duplicated Code, src/todo.js
**Where:** src/todo.js, lines 62-69 (renderPendingRows) and
lines 71-78 (renderCompletedRows)
**Smell:** Duplicated Code. Both methods are the same loop over
this.tasks; the only difference is which tasks they skip.
**Cost:** Any change to how a row is listed has to be made in two
places. If I fix a bug or add a column in renderPendingRows and forget
renderCompletedRows, completed tasks will show differently from pending
ones, and the bug only appears once a task is marked Done.
**Not yet fixing:** noted for a later week.

## 3. Long Parameter List, src/todo.js
**Where:** src/todo.js, line 124 (function buildTaskRow),
called on lines 66 and 75
**Smell:** Long Parameter List. buildTaskRow takes six
parameters: id, desc, completed, priority, createdAt, showActions.
**Cost:** Three of the six parameters are strings (desc, priority,
createdAt), so passing them in the wrong order does not cause an error;
the row just shows the wrong text. Adding a new task field means changing
the function and both places that call it.
**Not yet fixing:** noted for a later week.