import { Response } from 'express';
import { TodoItem } from '../models/TodoItem';
import { SortItemsRequest } from '../models/SortItemsRequest';

export class SortItemsController {
  static sort(req: SortItemsRequest, res: Response): void {
    const { items, sortBy, order } = req.body;
    const direction = order ?? 'asc';

    let sorted: TodoItem[];

    if (sortBy === 'date') {
      sorted = [...items].sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return direction === 'asc' ? dateA - dateB : dateB - dateA;
      });
    } else {
      // sortBy === 'title' (alphabetical)
      sorted = [...items].sort((a, b) => {
        const titleA = a.title.toLowerCase();
        const titleB = b.title.toLowerCase();
        if (titleA < titleB) return direction === 'asc' ? -1 : 1;
        if (titleA > titleB) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    res.json(sorted);
  }
}
