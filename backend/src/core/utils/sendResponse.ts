import { Response } from 'express';

interface ResponseOptions<T> {
  statusCode?: number;
  message?: string;
  data?: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
}

export function sendResponse<T>(res: Response, options: ResponseOptions<T>): Response {
  const { statusCode = 200, message = 'Success', data, meta } = options;

  return res.status(statusCode).json({
    success: true,
    message,
    ...(data !== undefined && { data }),
    ...(meta && { meta }),
  });
}

export function sendError(res: Response, statusCode: number, message: string): Response {
  return res.status(statusCode).json({
    success: false,
    message,
  });
}
