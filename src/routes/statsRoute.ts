import { Router } from 'express';
import { StatsController } from '../controllers/statsController';
import { validateStats } from '../middleware/validateStats';

const router = Router();

router.get('/stats', validateStats, StatsController.getStats);

export default router;
