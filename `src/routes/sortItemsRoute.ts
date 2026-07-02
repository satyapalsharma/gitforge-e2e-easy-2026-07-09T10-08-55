import { Router } from 'express';
import { validateSortItems } from '../middleware/validateSortItems';
import { SortItemsController } from '../controllers/sortItemsController';

const router = Router();

router.post('/sort', validateSortItems, SortItemsController.sort);

export default router;
