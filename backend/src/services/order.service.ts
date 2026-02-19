import { OrderStatus, PaymentStatus, DeliveryType } from '@prisma/client';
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
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  page?: number;
  limit?: number;
}

interface CreateOrderItem {
  productId: number;
  quantity: number;
  unitPrice: number;
}

interface CreateOrderData {
  customerId: number;
  items: CreateOrderItem[];
  deliveryAddress?: string;
  deliveryType?: DeliveryType;
  notes?: string;
  deliveryDate?: Date;
}

export class OrderService {
  async getAll(params: GetAllParams): Promise<PaginatedResult<any>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (params.search) {
      where.OR = [
        { orderNumber: { contains: params.search } },
        { customer: { name: { contains: params.search } } },
      ];
    }

    if (params.status) {
      where.status = params.status;
    }

    if (params.paymentStatus) {
      where.paymentStatus = params.paymentStatus;
    }

    const [data, total] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: { select: { id: true, name: true, company: true, phone: true } },
          _count: { select: { items: true } },
        },
      }),
      prisma.order.count({ where }),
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
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        customer: true,
        items: {
          include: {
            product: {
              select: { id: true, name: true, sku: true, unit: true, category: true },
            },
          },
        },
        invoices: true,
        createdBy: {
          select: {
            id: true,
            email: true,
            profile: { select: { firstName: true, lastName: true } },
          },
        },
      },
    });

    if (!order) {
      throw new AppError('Order not found.', 404);
    }

    return order;
  }

  async create(data: CreateOrderData, userId: number) {
    const orderNumber = `PPG-ORD-${Date.now().toString(36).toUpperCase()}`;

    // Validate customer exists
    const customer = await prisma.customer.findUnique({
      where: { id: data.customerId },
    });
    if (!customer) {
      throw new AppError('Customer not found.', 404);
    }

    if (!data.items || data.items.length === 0) {
      throw new AppError('Order must have at least one item.', 400);
    }

    return prisma.$transaction(async (tx) => {
      // Calculate totals
      const items = data.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        total: item.quantity * item.unitPrice,
      }));

      const subtotal = items.reduce((sum, item) => sum + item.total, 0);
      const taxAmount = subtotal * 0.18; // 18% GST
      const totalAmount = subtotal + taxAmount;

      const order = await tx.order.create({
        data: {
          orderNumber,
          customerId: data.customerId,
          createdById: userId,
          subtotal,
          taxAmount,
          totalAmount,
          deliveryAddress: data.deliveryAddress,
          deliveryType: data.deliveryType,
          notes: data.notes,
          deliveryDate: data.deliveryDate,
          items: {
            create: items,
          },
        },
        include: {
          customer: true,
          items: { include: { product: true } },
        },
      });

      return order;
    });
  }

  async update(
    id: number,
    data: {
      deliveryAddress?: string;
      deliveryType?: DeliveryType;
      notes?: string;
      deliveryDate?: Date;
      discountAmount?: number;
    },
  ) {
    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      throw new AppError('Order not found.', 404);
    }

    return prisma.order.update({ where: { id }, data });
  }

  async updateStatus(id: number, status: OrderStatus) {
    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      throw new AppError('Order not found.', 404);
    }

    const updateData: any = { status };

    if (status === OrderStatus.DELIVERED) {
      updateData.deliveredAt = new Date();
    }

    return prisma.order.update({
      where: { id },
      data: updateData,
    });
  }

  async delete(id: number) {
    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      throw new AppError('Order not found.', 404);
    }

    if (order.status !== OrderStatus.ENQUIRY) {
      throw new AppError(
        'Only orders in ENQUIRY status can be deleted.',
        400,
      );
    }

    return prisma.order.delete({ where: { id } });
  }
}

export const orderService = new OrderService();
