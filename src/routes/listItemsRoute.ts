import { Router } from 'express';
import { ListItemsController } from '../controllers/listItemsController';

const router = Router();

router.get('/', ListItemsController.list);

export default router;
