import { ProductCategory, OrderStatus } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../core/utils/AppError';

interface PaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

interface GetAllParams {
  search?: string;
  category?: ProductCategory;
  page?: number;
  limit?: number;
}

export class ProductService {
  async getAll(params: GetAllParams): Promise<PaginatedResult<any>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (params.search) {
      where.OR = [
        { name: { contains: params.search } },
        { sku: { contains: params.search } },
      ];
    }

    if (params.category) {
      where.category = params.category;
    }

    const [data, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          images: { where: { isPrimary: true }, take: 1 },
          vendor: { select: { id: true, name: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getById(id: number) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        images: true,
        vendor: true,
      },
    });

    if (!product) {
      throw new AppError('Product not found.', 404);
    }

    return product;
  }

  async create(data: {
    name: string;
    sku: string;
    category: ProductCategory;
    brand?: string;
    unit: string;
    description?: string;
    mrp: number;
    sellingPrice: number;
    costPrice: number;
    minStock?: number;
    currentStock?: number;
    vendorId?: number;
  }) {
    const existing = await prisma.product.findUnique({
      where: { sku: data.sku },
    });
    if (existing) {
      throw new AppError('A product with this SKU already exists.', 400);
    }

    return prisma.product.create({ data });
  }

  async update(
    id: number,
    data: {
      name?: string;
      sku?: string;
      category?: ProductCategory;
      brand?: string;
      unit?: string;
      description?: string;
      mrp?: number;
      sellingPrice?: number;
      costPrice?: number;
      minStock?: number;
      currentStock?: number;
      vendorId?: number;
    },
  ) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new AppError('Product not found.', 404);
    }

    if (data.sku && data.sku !== product.sku) {
      const existing = await prisma.product.findUnique({
        where: { sku: data.sku },
      });
      if (existing) {
        throw new AppError('A product with this SKU already exists.', 400);
      }
    }

    return prisma.product.update({ where: { id }, data });
  }

  async delete(id: number) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new AppError('Product not found.', 404);
    }

    // Check for pending orders containing this product
    const pendingOrderItems = await prisma.orderItem.count({
      where: {
        productId: id,
        order: {
          status: {
            in: [
              OrderStatus.ENQUIRY,
              OrderStatus.PROFORMA_INVOICE,
              OrderStatus.PURCHASE_ORDER,
              OrderStatus.IN_PRODUCTION,
              OrderStatus.READY_FOR_DISPATCH,
            ],
          },
        },
      },
    });

    if (pendingOrderItems > 0) {
      throw new AppError(
        'Cannot delete product with pending orders.',
        400,
      );
    }

    return prisma.product.delete({ where: { id } });
  }
}

export const productService = new ProductService();
