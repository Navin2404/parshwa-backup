import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { vendorService } from '../../services/vendor.service';

// GET /api/v1/vendors
export const getAllVendors = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { search, page, limit } = req.query as {
      search?: string;
      page?: string;
      limit?: string;
    };

    const result = await vendorService.getAll({
      search,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    sendResponse(res, { data: result.data, meta: result.meta });
  },
);

// GET /api/v1/vendors/:id
export const getVendor = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const vendor = await vendorService.getById(Number(id));
    sendResponse(res, { data: vendor });
  },
);

// POST /api/v1/vendors
export const createVendor = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const vendor = await vendorService.create(req.body);
    sendResponse(res, { statusCode: 201, message: 'Vendor created successfully', data: vendor });
  },
);

// PATCH /api/v1/vendors/:id
export const updateVendor = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const vendor = await vendorService.update(Number(id), req.body);
    sendResponse(res, { data: vendor });
  },
);

// DELETE /api/v1/vendors/:id
export const deleteVendor = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    await vendorService.delete(Number(id));
    sendResponse(res, { message: 'Vendor deleted successfully' });
  },
);
