import { Router } from 'express';
import authRoutes from './v1/auth.routes';
import userRoutes from './v1/user.routes';
import customerRoutes from './v1/customer.routes';
import vendorRoutes from './v1/vendor.routes';
import productRoutes from './v1/product.routes';
import orderRoutes from './v1/order.routes';
import invoiceRoutes from './v1/invoice.routes';
import inventoryRoutes from './v1/inventory.routes';
import payableRoutes from './v1/payable.routes';
import reportRoutes from './v1/report.routes';

const router = Router();

const API_VERSION = '/v1';

router.use(`${API_VERSION}/auth`, authRoutes);
router.use(`${API_VERSION}/users`, userRoutes);
router.use(`${API_VERSION}/customers`, customerRoutes);
router.use(`${API_VERSION}/vendors`, vendorRoutes);
router.use(`${API_VERSION}/products`, productRoutes);
router.use(`${API_VERSION}/orders`, orderRoutes);
router.use(`${API_VERSION}/invoices`, invoiceRoutes);
router.use(`${API_VERSION}/inventory`, inventoryRoutes);
router.use(`${API_VERSION}/payables`, payableRoutes);
router.use(`${API_VERSION}/reports`, reportRoutes);

// Health check
router.get('/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'API is running', version: '1.0.0' });
});

export default router;
