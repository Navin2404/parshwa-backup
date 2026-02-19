import { PaymentStatus } from '@prisma/client';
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
  paymentStatus?: PaymentStatus;
  page?: number;
  limit?: number;
}

export class InvoiceService {
  async getAll(params: GetAllParams): Promise<PaginatedResult<any>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (params.search) {
      where.OR = [
        { invoiceNumber: { contains: params.search } },
        { order: { orderNumber: { contains: params.search } } },
        { order: { customer: { name: { contains: params.search } } } },
      ];
    }

    if (params.paymentStatus) {
      where.paymentStatus = params.paymentStatus;
    }

    const [data, total] = await Promise.all([
      prisma.invoice.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          order: {
            select: {
              id: true,
              orderNumber: true,
              totalAmount: true,
              customer: { select: { id: true, name: true, company: true } },
            },
          },
        },
      }),
      prisma.invoice.count({ where }),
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
    const invoice = await prisma.invoice.findUnique({
      where: { id },
      include: {
        order: {
          include: {
            customer: true,
            items: {
              include: {
                product: {
                  select: { id: true, name: true, sku: true, unit: true },
                },
              },
            },
          },
        },
      },
    });

    if (!invoice) {
      throw new AppError('Invoice not found.', 404);
    }

    return invoice;
  }

  async create(data: {
    orderId: number;
    amount: number;
    dueDate: Date;
    notes?: string;
  }) {
    const order = await prisma.order.findUnique({
      where: { id: data.orderId },
    });
    if (!order) {
      throw new AppError('Order not found.', 404);
    }

    const invoiceNumber = `PPG-INV-${Date.now().toString(36).toUpperCase()}`;

    return prisma.invoice.create({
      data: {
        invoiceNumber,
        orderId: data.orderId,
        amount: data.amount,
        dueDate: data.dueDate,
        notes: data.notes,
      },
      include: {
        order: {
          select: {
            id: true,
            orderNumber: true,
            customer: { select: { id: true, name: true } },
          },
        },
      },
    });
  }

  async update(
    id: number,
    data: {
      amount?: number;
      dueDate?: Date;
      paymentStatus?: PaymentStatus;
      notes?: string;
    },
  ) {
    const invoice = await prisma.invoice.findUnique({ where: { id } });
    if (!invoice) {
      throw new AppError('Invoice not found.', 404);
    }

    return prisma.invoice.update({ where: { id }, data });
  }
}

export const invoiceService = new InvoiceService();
