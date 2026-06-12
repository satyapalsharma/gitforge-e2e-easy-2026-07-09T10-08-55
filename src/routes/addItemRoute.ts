import { Router } from 'express';
import { AddItemController } from '../controllers/addItemController';
import { validateAddItem } from '../middleware/validateAddItem';

const router = Router();

router.post('/add', validateAddItem, AddItemController.add);

export default router;
