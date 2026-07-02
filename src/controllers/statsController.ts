import { Request, Response } from 'express';
import { todos } from './todoController';
import { Stats } from '../stats';
import { StatsResponse } from '../models/StatsResponse';

export class StatsController {
  static getStats(req: Request, res: Response): void {
    const total = Stats.totalTasks(todos);
    const active = Stats.pendingTasks(todos);
    const completed = Stats.completedTasks(todos);
    const response: StatsResponse = { total, active, completed };
    res.json(response);
  }
}
