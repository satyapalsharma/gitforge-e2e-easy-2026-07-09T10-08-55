import { Request, Response } from 'express';
import { TodoItem } from '../models/TodoItem';
import { TodoItemModel } from '../models/TodoItem';
import { todos } from './todoController';

export class CompleteItemController {
  static complete(req: Request, res: Response): void {
    const { id } = req.params;

    if (!id || typeof id !== 'string') {
      res.status(400).json({ error: 'Item id is required' });
      return;
    }

    const index = todos.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Todo item not found' });
      return;
    }

    todos[index] = TodoItemModel.complete(todos[index]);
    res.json(todos[index]);
  }

  static seed(data: TodoItem[]): void {
    // Replace the shared array
    todos.length = 0;
    todos.push(...data);
  }
}
