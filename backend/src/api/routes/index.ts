import { Router } from 'express';
import authRoutes from './v1/auth.routes';
import userRoutes from './v1/user.routes';

const router = Router();

const API_VERSION = '/v1';

router.use(`${API_VERSION}/auth`, authRoutes);
router.use(`${API_VERSION}/users`, userRoutes);

// Health check
router.get('/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'API is running', version: '1.0.0' });
});

export default router;
