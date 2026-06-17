import { Request, Response, NextFunction } from 'express';

export function validateCompleteItem(req: Request, res: Response, next: NextFunction): void {
  const { id } = req.params;

  if (!id || typeof id !== 'string' || id.trim().length === 0) {
    res.status(400).json({ error: 'Item id must be a non‑empty string' });
    return;
  }

  next();
}
