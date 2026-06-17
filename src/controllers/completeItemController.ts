import { Request, Response } from 'express';
import { TodoItem } from '../models/TodoItem';
import { TodoItemModel } from '../models/TodoItem';

let items: TodoItem[] = [];

export class CompleteItemController {
  static complete(req: Request, res: Response): void {
    const { id } = req.params;

    if (!id || typeof id !== 'string') {
      res.status(400).json({ error: 'Item id is required' });
      return;
    }

    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Todo item not found' });
      return;
    }

    items[index] = TodoItemModel.complete(items[index]);
    res.json(items[index]);
  }

  static seed(data: TodoItem[]): void {
    items = data;
  }
}
