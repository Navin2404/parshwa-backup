import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../core/utils/AppError';
import { Prisma } from '@prisma/client';

function handlePrismaError(err: Prisma.PrismaClientKnownRequestError): AppError {
  switch (err.code) {
    case 'P2002':
      return new AppError(
        `A record with this ${(err.meta?.target as string[])?.join(', ')} already exists.`,
        409,
      );
    case 'P2025':
      return new AppError('Record not found.', 404);
    case 'P2003':
      return new AppError('Related record not found.', 400);
    default:
      return new AppError('Database error occurred.', 500);
  }
}

function handleJWTError(): AppError {
  return new AppError('Invalid token. Please log in again.', 401);
}

function handleJWTExpiredError(): AppError {
  return new AppError('Your token has expired. Please log in again.', 401);
}

export function globalErrorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  let error = err as AppError & { code?: string };

  // Handle Prisma errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    error = handlePrismaError(err);
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') error = handleJWTError();
  if (err.name === 'TokenExpiredError') error = handleJWTExpiredError();

  // Operational errors: send structured response
  if ((error as AppError).isOperational) {
    res.status((error as AppError).statusCode).json({
      success: false,
      message: error.message,
    });
    return;
  }

  // Programming/unexpected errors: don't leak details
  console.error('UNHANDLED ERROR:', err);
  res.status(500).json({
    success: false,
    message: 'Something went wrong. Please try again later.',
  });
}
