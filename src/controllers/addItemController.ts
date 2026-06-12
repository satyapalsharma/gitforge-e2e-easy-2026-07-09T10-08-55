import { Request, Response } from 'express';
import { TodoItemModel, TodoItem } from '../models/TodoItem';

// In-memory list for this feature
const items: TodoItem[] = [];

export class AddItemController {
  static add(req: Request, res: Response): void {
    const { title } = req.body as { title: string };
    const newItem = TodoItemModel.create(title);
    items.push(newItem);
    res.status(201).json(newItem);
  }
}
