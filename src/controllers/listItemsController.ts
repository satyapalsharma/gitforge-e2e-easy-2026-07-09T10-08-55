import { Request, Response } from 'express';
import { TodoItem } from '../models/TodoItem';

const items: TodoItem[] = [];

export class ListItemsController {
  static list(req: Request, res: Response): void {
    res.json(items);
  }
}
