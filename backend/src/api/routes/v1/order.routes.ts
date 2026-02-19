import { Router } from 'express';
import {
  getAllOrders,
  getOrder,
  createOrder,
  updateOrder,
  updateOrderStatus,
  deleteOrder,
} from '../../controllers/order.controller';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validation.middleware';
import {
  createOrderSchema,
  updateOrderSchema,
  updateOrderStatusSchema,
} from '../../validations/order.validation';

const router = Router();

router.use(protect);

router.get('/', getAllOrders);
router.post('/', validate(createOrderSchema), createOrder);
router.get('/:id', getOrder);
router.patch('/:id', validate(updateOrderSchema), updateOrder);
router.patch('/:id/status', validate(updateOrderStatusSchema), updateOrderStatus);
router.delete('/:id', deleteOrder);

export default router;
