import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { inventoryService } from '../../services/inventory.service';

// GET /api/v1/inventory/movements
export const getMovements = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { productId, type, page, limit } = req.query as {
      productId?: string;
      type?: string;
      page?: string;
      limit?: string;
    };

    const result = await inventoryService.getMovements({
      productId: productId ? Number(productId) : undefined,
      type: type as any,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    sendResponse(res, { data: result.data, meta: result.meta });
  },
);

// POST /api/v1/inventory/adjust
export const adjustStock = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const movement = await inventoryService.adjustStock(req.body);
    sendResponse(res, { statusCode: 201, message: 'Stock adjusted successfully', data: movement });
  },
);
