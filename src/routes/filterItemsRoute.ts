import { Router } from 'express';
import { FilterItemsController } from '../controllers/filterItemsController';
import { validateFilterItems } from '../middleware/validateFilterItems';

const router = Router();

// GET /api/todos?filter=all|active|completed
router.get('/todos', validateFilterItems, FilterItemsController.filter);

export default router;
