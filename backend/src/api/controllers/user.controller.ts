import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { AppError } from '../../core/utils/AppError';
import { prisma } from '../../config/database';
import { UserRole } from '@prisma/client';

// GET /api/v1/users
export const getAllUsers = catchAsync(async (_req: Request, res: Response, _next: NextFunction) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      role: true,
      status: true,
      profile: true,
      createdAt: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  sendResponse(res, { data: users });
});

// GET /api/v1/users/:id
export const getUser = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const user = await prisma.user.findUnique({
    where: { id: Number(req.params.id) },
    select: { id: true, email: true, role: true, status: true, profile: true },
  });

  if (!user) return next(new AppError('User not found.', 404));

  sendResponse(res, { data: user });
});

// POST /api/v1/users
export const createUser = catchAsync(async (req: Request, res: Response, _next: NextFunction) => {
  const { email, password, role, firstName, lastName, phone, designation } = req.body as {
    email: string;
    password: string;
    role: UserRole;
    firstName: string;
    lastName: string;
    phone?: string;
    designation?: string;
  };

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      role,
      profile: {
        create: { firstName, lastName, phone, designation },
      },
    },
    select: { id: true, email: true, role: true, status: true, profile: true },
  });

  sendResponse(res, { statusCode: 201, message: 'User created successfully', data: user });
});

// PATCH /api/v1/users/:id
export const updateUser = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const userId = Number(req.params.id);

  const existing = await prisma.user.findUnique({ where: { id: userId } });
  if (!existing) return next(new AppError('User not found.', 404));

  const { role, status, firstName, lastName, phone, designation } = req.body as {
    role?: UserRole;
    status?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
    firstName?: string;
    lastName?: string;
    phone?: string;
    designation?: string;
  };

  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      ...(role && { role }),
      ...(status && { status }),
      profile: {
        upsert: {
          create: { firstName: firstName ?? '', lastName: lastName ?? '' },
          update: {
            ...(firstName && { firstName }),
            ...(lastName && { lastName }),
            ...(phone && { phone }),
            ...(designation && { designation }),
          },
        },
      },
    },
    select: { id: true, email: true, role: true, status: true, profile: true },
  });

  sendResponse(res, { data: user });
});

// DELETE /api/v1/users/:id
export const deleteUser = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const userId = Number(req.params.id);

  // Prevent self-deletion
  if (req.user?.id === userId) {
    return next(new AppError('You cannot delete your own account.', 400));
  }

  const existing = await prisma.user.findUnique({ where: { id: userId } });
  if (!existing) return next(new AppError('User not found.', 404));

  // Soft delete — deactivate instead of hard delete
  await prisma.user.update({
    where: { id: userId },
    data: { status: 'INACTIVE' },
  });

  sendResponse(res, { message: 'User deactivated successfully' });
});
