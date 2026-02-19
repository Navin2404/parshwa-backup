import { Router } from 'express';
import {
  getAllPayables,
  getPayable,
  createPayable,
  updatePayable,
  recordPayment,
} from '../../controllers/payable.controller';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validation.middleware';
import {
  createPayableSchema,
  updatePayableSchema,
  recordPaymentSchema,
} from '../../validations/payable.validation';

const router = Router();

router.use(protect);

router.get('/', getAllPayables);
router.post('/', validate(createPayableSchema), createPayable);
router.get('/:id', getPayable);
router.patch('/:id', validate(updatePayableSchema), updatePayable);
router.post('/:id/payment', validate(recordPaymentSchema), recordPayment);

export default router;
