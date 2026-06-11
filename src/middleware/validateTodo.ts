import { Request, Response, NextFunction } from 'express';

export function validateTodo(req: Request, res: Response, next: NextFunction): void {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    res.status(400).json({ error: 'Title must be a non-empty string' });
    return;
  }
  next();
}
