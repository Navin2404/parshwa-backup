import { Router } from 'express';
import {
  getAllInvoices,
  getInvoice,
  createInvoice,
  updateInvoice,
} from '../../controllers/invoice.controller';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validation.middleware';
import { createInvoiceSchema, updateInvoiceSchema } from '../../validations/invoice.validation';

const router = Router();

router.use(protect);

router.get('/', getAllInvoices);
router.post('/', validate(createInvoiceSchema), createInvoice);
router.get('/:id', getInvoice);
router.patch('/:id', validate(updateInvoiceSchema), updateInvoice);

export default router;
