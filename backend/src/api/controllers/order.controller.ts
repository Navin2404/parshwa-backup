import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { orderService } from '../../services/order.service';

// GET /api/v1/orders
export const getAllOrders = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { search, page, limit } = req.query as {
      search?: string;
      page?: string;
      limit?: string;
    };

    const result = await orderService.getAll({
      search,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    sendResponse(res, { data: result.data, meta: result.meta });
  },
);

// GET /api/v1/orders/:id
export const getOrder = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const order = await orderService.getById(Number(id));
    sendResponse(res, { data: order });
  },
);

// POST /api/v1/orders
export const createOrder = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const userId = req.user!.id;
    const order = await orderService.create(req.body, userId);
    sendResponse(res, { statusCode: 201, message: 'Order created successfully', data: order });
  },
);

// PATCH /api/v1/orders/:id
export const updateOrder = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const order = await orderService.update(Number(id), req.body);
    sendResponse(res, { data: order });
  },
);

// PATCH /api/v1/orders/:id/status
export const updateOrderStatus = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const { status } = req.body as { status: import('@prisma/client').OrderStatus };
    const order = await orderService.updateStatus(Number(id), status);
    sendResponse(res, { data: order });
  },
);

// DELETE /api/v1/orders/:id
export const deleteOrder = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    await orderService.delete(Number(id));
    sendResponse(res, { message: 'Order deleted successfully' });
  },
);
