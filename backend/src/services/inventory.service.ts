import { MovementType } from '@prisma/client';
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

interface GetMovementsParams {
  productId?: number;
  type?: MovementType;
  page?: number;
  limit?: number;
}

interface AdjustStockData {
  productId: number;
  type: MovementType;
  quantity: number;
  note?: string;
  reference?: string;
}

export class InventoryService {
  async getMovements(params: GetMovementsParams): Promise<PaginatedResult<any>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (params.productId) {
      where.productId = params.productId;
    }

    if (params.type) {
      where.type = params.type;
    }

    const [data, total] = await Promise.all([
      prisma.inventoryMovement.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          product: {
            select: { id: true, name: true, sku: true, unit: true, currentStock: true },
          },
        },
      }),
      prisma.inventoryMovement.count({ where }),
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

  async adjustStock(data: AdjustStockData) {
    const product = await prisma.product.findUnique({
      where: { id: data.productId },
    });

    if (!product) {
      throw new AppError('Product not found.', 404);
    }

    if (data.quantity <= 0) {
      throw new AppError('Quantity must be greater than zero.', 400);
    }

    return prisma.$transaction(async (tx) => {
      // Create the movement record
      const movement = await tx.inventoryMovement.create({
        data: {
          productId: data.productId,
          type: data.type,
          quantity: data.quantity,
          note: data.note,
          reference: data.reference,
        },
      });

      // Calculate stock change based on movement type
      let stockChange: number;
      switch (data.type) {
        case MovementType.IN:
          stockChange = data.quantity;
          break;
        case MovementType.OUT:
          stockChange = -data.quantity;
          break;
        case MovementType.ADJUSTMENT:
          // Adjustment sets absolute value - compute the delta
          stockChange = data.quantity - product.currentStock;
          break;
        default:
          stockChange = 0;
      }

      const updatedProduct = await tx.product.update({
        where: { id: data.productId },
        data: {
          currentStock: {
            increment: stockChange,
          },
        },
      });

      return { movement, product: updatedProduct };
    });
  }
}

export const inventoryService = new InventoryService();
