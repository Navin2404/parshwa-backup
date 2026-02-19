import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { sendTokenCookie } from '../../core/utils/generateToken';
import { authService } from '../../services/auth.service';

export const login = catchAsync(async (req: Request, res: Response, _next: NextFunction) => {
  const { email, password } = req.body as { email: string; password: string };

  const result = await authService.login(email, password);

  // Send cookie + JSON response
  sendTokenCookie(res, result.token);

  sendResponse(res, {
    statusCode: 200,
    message: 'Login successful',
    data: {
      token: result.token,
      user: result.user,
    },
  });
});

export const logout = catchAsync(async (_req: Request, res: Response, _next: NextFunction) => {
  res.clearCookie('token');
  sendResponse(res, { statusCode: 200, message: 'Logged out successfully' });
});

export const getMe = catchAsync(async (req: Request, res: Response, _next: NextFunction) => {
  const user = await authService.getMe(req.user!.id);
  sendResponse(res, { data: user });
});

export const changePassword = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { currentPassword, newPassword } = req.body as {
      currentPassword: string;
      newPassword: string;
    };

    await authService.changePassword(req.user!.id, currentPassword, newPassword);

    // Invalidate cookie after password change
    res.clearCookie('token');
    sendResponse(res, { message: 'Password changed successfully. Please log in again.' });
  },
);
