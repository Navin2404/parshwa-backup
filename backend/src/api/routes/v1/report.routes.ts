import { Router } from 'express';
import {
  getDashboardStats,
  getSalesReport,
  getInventoryReport,
} from '../../controllers/report.controller';
import { protect } from '../../middlewares/auth.middleware';

const router = Router();

router.use(protect);

router.get('/dashboard', getDashboardStats);
router.get('/sales', getSalesReport);
router.get('/inventory', getInventoryReport);

export default router;
