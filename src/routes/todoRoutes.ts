import { Router } from 'express';
import { TodoController } from '../controllers/todoController';
import { validateTodo } from '../middleware/validateTodo';

const router = Router();

router.post('/', validateTodo, TodoController.add);
router.get('/', TodoController.list);
router.patch('/:id/complete', TodoController.complete);
router.delete('/:id', TodoController.delete);
router.put('/:id', validateTodo, TodoController.edit);

export default router;
