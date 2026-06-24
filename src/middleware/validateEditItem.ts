import { Request, Response, NextFunction } from 'express';
import { EditItemRequest } from '../models/EditItemRequest';

export function validateEditItem(req: Request, res: Response, next: NextFunction): void {
  const { id } = req.params;
  const { title } = req.body as EditItemRequest;

  if (!id || typeof id !== 'string' || id.trim().length === 0) {
    res.status(400).json({ error: 'Item id must be a non‑empty string' });
    return;
  }

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    res.status(400).json({ error: 'Title must be a non‑empty string' });
    return;
  }

  next();
}
