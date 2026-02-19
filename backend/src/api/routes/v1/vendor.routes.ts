import { Router } from 'express';
import {
  getAllVendors,
  getVendor,
  createVendor,
  updateVendor,
  deleteVendor,
} from '../../controllers/vendor.controller';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validation.middleware';
import { createVendorSchema, updateVendorSchema } from '../../validations/vendor.validation';

const router = Router();

router.use(protect);

router.get('/', getAllVendors);
router.post('/', validate(createVendorSchema), createVendor);
router.get('/:id', getVendor);
router.patch('/:id', validate(updateVendorSchema), updateVendor);
router.delete('/:id', deleteVendor);

export default router;
