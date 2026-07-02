import { Request, Response, NextFunction } from 'express';

export function validateStats(req: Request, res: Response, next: NextFunction): void {
  // No validation required for GET /stats
  next();
}
