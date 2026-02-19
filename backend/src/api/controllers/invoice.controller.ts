import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { invoiceService } from '../../services/invoice.service';

// GET /api/v1/invoices
export const getAllInvoices = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { search, page, limit } = req.query as {
      search?: string;
      page?: string;
      limit?: string;
    };

    const result = await invoiceService.getAll({
      search,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    sendResponse(res, { data: result.data, meta: result.meta });
  },
);

// GET /api/v1/invoices/:id
export const getInvoice = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const invoice = await invoiceService.getById(Number(id));
    sendResponse(res, { data: invoice });
  },
);

// POST /api/v1/invoices
export const createInvoice = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const invoice = await invoiceService.create(req.body);
    sendResponse(res, { statusCode: 201, message: 'Invoice created successfully', data: invoice });
  },
);

// PATCH /api/v1/invoices/:id
export const updateInvoice = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const invoice = await invoiceService.update(Number(id), req.body);
    sendResponse(res, { data: invoice });
  },
);
