import { Request, Response, NextFunction } from 'express';

/**
 * Validates the `filter` query parameter for the "Filter Items" endpoint.
 * Allowed values: "all", "active", "completed" (case‑sensitive).
 * If the parameter is present and invalid, returns a 400 error.
 */
export function validateFilterItems(req: Request, res: Response, next: NextFunction): void {
  const { filter } = req.query;

  // If filter is not provided, it's fine – we'll default to "all"
  if (filter === undefined) {
    next();
    return;
  }

  if (typeof filter !== 'string') {
    res.status(400).json({ error: 'Filter must be a string' });
    return;
  }

  const allowedValues = ['all', 'active', 'completed'];
  if (!allowedValues.includes(filter)) {
    res.status(400).json({
      error: `Filter must be one of: ${allowedValues.join(', ')}`,
    });
    return;
  }

  next();
}
