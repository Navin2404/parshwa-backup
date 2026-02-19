import bcrypt from 'bcryptjs';
import { prisma } from '../config/database';
import { AppError } from '../core/utils/AppError';
import { generateAccessToken } from '../core/utils/generateToken';

export interface LoginResult {
  token: string;
  user: {
    id: number;
    email: string;
    role: string;
    profile: {
      firstName: string;
      lastName: string;
      avatar: string | null;
    } | null;
  };
}

export class AuthService {
  async login(email: string, password: string): Promise<LoginResult> {
    // 1. Find user with profile
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        profile: {
          select: { firstName: true, lastName: true, avatar: true },
        },
      },
    });

    if (!user) {
      throw new AppError('Invalid email or password.', 401);
    }

    if (user.status !== 'ACTIVE') {
      throw new AppError('Your account is inactive. Contact an administrator.', 403);
    }

    // 2. Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new AppError('Invalid email or password.', 401);
    }

    // 3. Generate token
    const token = generateAccessToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        profile: user.profile,
      },
    };
  }

  async changePassword(
    userId: number,
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new AppError('User not found.', 404);

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) throw new AppError('Current password is incorrect.', 400);

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });
  }

  async getMe(userId: number) {
    return prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        status: true,
        profile: true,
      },
    });
  }
}

export const authService = new AuthService();
