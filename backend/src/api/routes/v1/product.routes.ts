import { Router } from 'express';
import {
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../../controllers/product.controller';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validation.middleware';
import { createProductSchema, updateProductSchema } from '../../validations/product.validation';

const router = Router();

router.use(protect);

router.get('/', getAllProducts);
router.post('/', validate(createProductSchema), createProduct);
router.get('/:id', getProduct);
router.patch('/:id', validate(updateProductSchema), updateProduct);
router.delete('/:id', deleteProduct);

export default router;
