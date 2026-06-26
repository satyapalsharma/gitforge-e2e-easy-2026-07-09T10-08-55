import { Request, Response } from 'express';
import { TodoItem } from '../models/TodoItem';
import { FilterItemsRequest } from '../models/FilterItemsRequest';
import { todos } from './todoController';

export class FilterItemsController {
  static filter(req: Request, res: Response): void {
    const filterParam = (req as FilterItemsRequest).query.filter || 'all';

    let filtered: TodoItem[];

    switch (filterParam) {
      case 'active':
        filtered = todos.filter((item) => !item.completed);
        break;
      case 'completed':
        filtered = todos.filter((item) => item.completed);
        break;
      case 'all':
      default:
        filtered = todos;
        break;
    }

    res.json(filtered);
  }
}
