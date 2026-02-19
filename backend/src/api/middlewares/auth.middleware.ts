import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../../config/database';
import { AppError } from '../../core/utils/AppError';
import { catchAsync } from '../../core/utils/catchAsync';
import { UserRole } from '@prisma/client';
import { hasPermission, Permission } from '../../core/constants/permissions';
import { Role } from '../../core/constants/roles';

interface JwtPayload {
  id: number;
  email: string;
  role: string;
}

// ─────────────────────────────────────────────
// Protect: verify JWT & attach user to request
// ─────────────────────────────────────────────
export const protect = catchAsync(async (req: Request, _res: Response, next: NextFunction) => {
  let token: string | undefined;

  // 1. Get token from Authorization header or cookie
  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token as string;
  }

  if (!token) {
    return next(new AppError('You are not logged in. Please log in to get access.', 401));
  }

  // 2. Verify token
  let decoded: JwtPayload;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
  } catch {
    return next(new AppError('Invalid or expired token. Please log in again.', 401));
  }

  // 3. Check if user still exists
  const user = await prisma.user.findUnique({
    where: { id: decoded.id },
    select: { id: true, email: true, role: true, status: true },
  });

  if (!user) {
    return next(new AppError('The user belonging to this token no longer exists.', 401));
  }

  if (user.status !== 'ACTIVE') {
    return next(new AppError('Your account has been deactivated. Contact an administrator.', 403));
  }

  // 4. Attach user to request
  req.user = { id: user.id, email: user.email, role: user.role };
  next();
});

// ─────────────────────────────────────────────
// Restrict To: role-based access control
// ─────────────────────────────────────────────
export const restrictTo = (...roles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new AppError('You are not logged in.', 401));
    }
    if (!roles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to perform this action.', 403));
    }
    next();
  };
};

// ─────────────────────────────────────────────
// Require Permission: fine-grained access control
// ─────────────────────────────────────────────
export const requirePermission = (permission: Permission) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new AppError('You are not logged in.', 401));
    }
    if (!hasPermission(req.user.role as Role, permission)) {
      return next(
        new AppError(`You do not have permission: ${permission}`, 403),
      );
    }
    next();
  };
};
