import { Router } from 'express';
import {
  getAllUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
} from '../../controllers/user.controller';
import { protect, restrictTo } from '../../middlewares/auth.middleware';

const router = Router();

// All user management routes require authentication + admin role
router.use(protect);

router.get('/', restrictTo('ADMIN', 'MANAGEMENT'), getAllUsers);
router.post('/', restrictTo('ADMIN'), createUser);
router.get('/:id', restrictTo('ADMIN', 'MANAGEMENT'), getUser);
router.patch('/:id', restrictTo('ADMIN', 'MANAGEMENT'), updateUser);
router.delete('/:id', restrictTo('ADMIN'), deleteUser);

export default router;
