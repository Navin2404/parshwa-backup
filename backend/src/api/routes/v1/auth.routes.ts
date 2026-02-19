import { Router } from 'express';
import { login, logout, getMe, changePassword } from '../../controllers/auth.controller';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validation.middleware';
import { authLimiter } from '../../middlewares/rateLimiter.middleware';
import { loginSchema, changePasswordSchema } from '../../validations/auth.validation';

const router = Router();

router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);
router.patch('/change-password', protect, validate(changePasswordSchema), changePassword);

export default router;
