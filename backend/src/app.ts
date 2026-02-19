import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';

import { globalLimiter } from './api/middlewares/rateLimiter.middleware';
import { globalErrorHandler } from './api/middlewares/errorHandler.middleware';
import { AppError } from './core/utils/AppError';
import apiRouter from './api/routes';

const app: Application = express();

// ─────────────────────────────────────────────
// Security Middlewares
// ─────────────────────────────────────────────
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  }),
);

app.use(
  cors({
    origin: process.env.CLIENT_URL ?? 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

// ─────────────────────────────────────────────
// General Middlewares
// ─────────────────────────────────────────────
app.use(compression() as any);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ─────────────────────────────────────────────
// Rate Limiting
// ─────────────────────────────────────────────
app.use('/api', globalLimiter);

// ─────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────
app.use('/api', apiRouter);

// ─────────────────────────────────────────────
// 404 Handler
// ─────────────────────────────────────────────
app.all('*', (req: Request, _res: Response, next: NextFunction) => {
  next(new AppError(`Cannot find ${req.method} ${req.originalUrl} on this server.`, 404));
});

// ─────────────────────────────────────────────
// Global Error Handler
// ─────────────────────────────────────────────
app.use(globalErrorHandler);

export default app;
