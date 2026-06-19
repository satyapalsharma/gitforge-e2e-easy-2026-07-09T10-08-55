import { Request, Response } from 'express';
import { TodoItem } from '../models/TodoItem';
import { TodoItemModel } from '../models/TodoItem';

// In‑memory store, following the pattern of other controllers
let items: TodoItem[] = [];

export class DeleteItemController {
  static delete(req: Request, res: Response): void {
    const { id } = req.params;

    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Item not found' });
      return;
    }

    items.splice(index, 1);
    res.status(204).send();
  }

  // Optional seed method for testing (mirrors CompleteItemController)
  static seed(data: TodoItem[]): void {
    items = data;
  }
}
