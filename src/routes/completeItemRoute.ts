import { Router } from 'express';
import { CompleteItemController } from '../controllers/completeItemController';
import { validateCompleteItem } from '../middleware/validateCompleteItem';

const router = Router();

router.patch(
  '/items/:id/complete',
  validateCompleteItem,
  CompleteItemController.complete
);

export default router;
