import jwt from 'jsonwebtoken';
import { Response } from 'express';

interface TokenPayload {
  id: number;
  email: string;
  role: string;
}

export function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  } as jwt.SignOptions);
}

export function sendTokenCookie(res: Response, token: string): void {
  const cookieExpiresDays = parseInt(process.env.JWT_COOKIE_EXPIRES_IN ?? '7', 10);

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: cookieExpiresDays * 24 * 60 * 60 * 1000,
  });
}
