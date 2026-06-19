import { Router } from 'express';
import { DeleteItemController } from '../controllers/deleteItemController';
import { validateDeleteItem } from '../middleware/validateDeleteItem';

const router = Router();

router.delete('/items/:id', validateDeleteItem, DeleteItemController.delete);

export default router;
