import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { productService } from '../../services/product.service';

// GET /api/v1/products
export const getAllProducts = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { search, page, limit } = req.query as {
      search?: string;
      page?: string;
      limit?: string;
    };

    const result = await productService.getAll({
      search,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    sendResponse(res, { data: result.data, meta: result.meta });
  },
);

// GET /api/v1/products/:id
export const getProduct = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const product = await productService.getById(Number(id));
    sendResponse(res, { data: product });
  },
);

// POST /api/v1/products
export const createProduct = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const product = await productService.create(req.body);
    sendResponse(res, { statusCode: 201, message: 'Product created successfully', data: product });
  },
);

// PATCH /api/v1/products/:id
export const updateProduct = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const product = await productService.update(Number(id), req.body);
    sendResponse(res, { data: product });
  },
);

// DELETE /api/v1/products/:id
export const deleteProduct = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    await productService.delete(Number(id));
    sendResponse(res, { message: 'Product deleted successfully' });
  },
);
