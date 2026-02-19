import { Router } from 'express';
import { getMovements, adjustStock } from '../../controllers/inventory.controller';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validation.middleware';
import { adjustStockSchema } from '../../validations/inventory.validation';

const router = Router();

router.use(protect);

router.get('/movements', getMovements);
router.post('/adjust', validate(adjustStockSchema), adjustStock);

export default router;
