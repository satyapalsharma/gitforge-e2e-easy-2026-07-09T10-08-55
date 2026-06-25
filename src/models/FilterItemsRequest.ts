import { Request } from 'express';

export interface FilterItemsRequest extends Request {
  query: {
    filter?: string;
  };
}
