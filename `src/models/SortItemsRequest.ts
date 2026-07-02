import { Request } from 'express';
import { TodoItem } from './TodoItem';

export interface SortItemsRequest extends Request {
  body: {
    items: TodoItem[];
    sortBy: 'date' | 'title';
    order?: 'asc' | 'desc';
  };
}
