import { Request, Response } from 'express';
import { TodoItem } from '../models/TodoItem';

let items: TodoItem[] = [];

export class EditItemController {
  static edit(req: Request, res: Response): void {
    const { id } = req.params;
    const { title } = req.body as { title: string };

    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Item not found' });
      return;
    }

    items[index] = { ...items[index], title };
    res.json(items[index]);
  }

  static seed(data: TodoItem[]): void {
    items = data;
  }
}
