import { Request, Response, NextFunction } from 'express';
import { DeleteItemRequest } from '../models/DeleteItemRequest';

export function validateDeleteItem(req: Request, res: Response, next: NextFunction): void {
  const { id } = req.params as DeleteItemRequest;

  if (!id || typeof id !== 'string' || id.trim().length === 0) {
    res.status(400).json({ error: 'Item id must be a non‑empty string' });
    return;
  }

  next();
}
