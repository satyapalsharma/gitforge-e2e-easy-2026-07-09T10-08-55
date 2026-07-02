import { Request, Response, NextFunction } from 'express';

export function validateSortItems(req: Request, res: Response, next: NextFunction): void {
  const { items, sortBy, order } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    res.status(400).json({ error: 'items must be a non‑empty array' });
    return;
  }

  const allowedSortBy = ['date', 'title'];
  if (!allowedSortBy.includes(sortBy)) {
    res.status(400).json({ error: `sortBy must be one of 'date' or 'title'` });
    return;
  }

  if (order !== undefined && order !== 'asc' && order !== 'desc') {
    res.status(400).json({ error: `order must be 'asc' or 'desc'` });
    return;
  }

  next();
}
