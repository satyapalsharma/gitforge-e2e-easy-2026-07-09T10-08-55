import { Request, Response } from 'express';
import { TodoItem, TodoItemModel } from '../models/TodoItem';

// In-memory store for demonstration
let todos: TodoItem[] = [];

export { todos };

export class TodoController {
  static add(req: Request, res: Response): void {
    const { title } = req.body;
    if (!title || typeof title !== 'string') {
      res.status(400).json({ error: 'Title is required' });
      return;
    }
    const newItem = TodoItemModel.create(title);
    todos.push(newItem);
    res.status(201).json(newItem);
  }

  static list(req: Request, res: Response): void {
    res.json(todos);
  }

  static complete(req: Request, res: Response): void {
    const { id } = req.params;
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }
    todos[index] = TodoItemModel.complete(todos[index]);
    res.json(todos[index]);
  }

  static delete(req: Request, res: Response): void {
    const { id } = req.params;
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }
    todos.splice(index, 1);
    res.status(204).send();
  }

  static edit(req: Request, res: Response): void {
    const { id } = req.params;
    const { title } = req.body;
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }
    if (title && typeof title === 'string') {
      todos[index] = { ...todos[index], title };
    }
    res.json(todos[index]);
  }
}
