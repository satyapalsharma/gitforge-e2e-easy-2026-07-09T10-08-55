import { Router } from 'express';
import { EditItemController } from '../controllers/editItemController';
import { validateEditItem } from '../middleware/validateEditItem';

const router = Router();

router.put('/items/:id', validateEditItem, EditItemController.edit);

export default router;
