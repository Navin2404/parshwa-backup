import { Router } from 'express';
import {
  getAllCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from '../../controllers/customer.controller';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validation.middleware';
import { createCustomerSchema, updateCustomerSchema } from '../../validations/customer.validation';

const router = Router();

router.use(protect);

router.get('/', getAllCustomers);
router.post('/', validate(createCustomerSchema), createCustomer);
router.get('/:id', getCustomer);
router.patch('/:id', validate(updateCustomerSchema), updateCustomer);
router.delete('/:id', deleteCustomer);

export default router;
