import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { payableService } from '../../services/payable.service';

// GET /api/v1/payables
export const getAllPayables = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { page, limit } = req.query as {
      page?: string;
      limit?: string;
    };

    const result = await payableService.getAll({
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    sendResponse(res, { data: result.data, meta: result.meta });
  },
);

// GET /api/v1/payables/:id
export const getPayable = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const payable = await payableService.getById(Number(id));
    sendResponse(res, { data: payable });
  },
);

// POST /api/v1/payables
export const createPayable = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const payable = await payableService.create(req.body);
    sendResponse(res, { statusCode: 201, message: 'Payable created successfully', data: payable });
  },
);

// PATCH /api/v1/payables/:id
export const updatePayable = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const payable = await payableService.update(Number(id), req.body);
    sendResponse(res, { data: payable });
  },
);

// POST /api/v1/payables/:id/payments
export const recordPayment = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const { amount } = req.body as { amount: number };
    const payment = await payableService.recordPayment(Number(id), amount);
    sendResponse(res, { statusCode: 201, message: 'Payment recorded successfully', data: payment });
  },
);
