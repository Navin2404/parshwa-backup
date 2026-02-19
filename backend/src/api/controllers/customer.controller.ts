import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { customerService } from '../../services/customer.service';

// GET /api/v1/customers
export const getAllCustomers = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { search, page, limit } = req.query as {
      search?: string;
      page?: string;
      limit?: string;
    };

    const result = await customerService.getAll({
      search,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    sendResponse(res, { data: result.data, meta: result.meta });
  },
);

// GET /api/v1/customers/:id
export const getCustomer = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const customer = await customerService.getById(Number(id));
    sendResponse(res, { data: customer });
  },
);

// POST /api/v1/customers
export const createCustomer = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const customer = await customerService.create(req.body);
    sendResponse(res, { statusCode: 201, message: 'Customer created successfully', data: customer });
  },
);

// PATCH /api/v1/customers/:id
export const updateCustomer = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const customer = await customerService.update(Number(id), req.body);
    sendResponse(res, { data: customer });
  },
);

// DELETE /api/v1/customers/:id
export const deleteCustomer = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    await customerService.delete(Number(id));
    sendResponse(res, { message: 'Customer deleted successfully' });
  },
);
