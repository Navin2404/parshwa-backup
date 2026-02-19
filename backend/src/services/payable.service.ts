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
  vendorId?: number;
  paymentStatus?: PaymentStatus;
  page?: number;
  limit?: number;
}

export class PayableService {
  async getAll(params: GetAllParams): Promise<PaginatedResult<any>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (params.vendorId) {
      where.vendorId = params.vendorId;
    }

    if (params.paymentStatus) {
      where.paymentStatus = params.paymentStatus;
    }

    const [data, total] = await Promise.all([
      prisma.payable.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          vendor: {
            select: { id: true, name: true, contactPerson: true, phone: true },
          },
        },
      }),
      prisma.payable.count({ where }),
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
    const payable = await prisma.payable.findUnique({
      where: { id },
      include: {
        vendor: true,
      },
    });

    if (!payable) {
      throw new AppError('Payable not found.', 404);
    }

    return payable;
  }

  async create(data: {
    vendorId: number;
    description: string;
    amount: number;
    dueDate: Date;
    reference?: string;
  }) {
    const vendor = await prisma.vendor.findUnique({
      where: { id: data.vendorId },
    });
    if (!vendor) {
      throw new AppError('Vendor not found.', 404);
    }

    return prisma.payable.create({
      data,
      include: {
        vendor: { select: { id: true, name: true } },
      },
    });
  }

  async update(
    id: number,
    data: {
      description?: string;
      amount?: number;
      dueDate?: Date;
      paymentStatus?: PaymentStatus;
      reference?: string;
    },
  ) {
    const payable = await prisma.payable.findUnique({ where: { id } });
    if (!payable) {
      throw new AppError('Payable not found.', 404);
    }

    return prisma.payable.update({ where: { id }, data });
  }

  async recordPayment(id: number, amount: number) {
    const payable = await prisma.payable.findUnique({ where: { id } });
    if (!payable) {
      throw new AppError('Payable not found.', 404);
    }

    if (amount <= 0) {
      throw new AppError('Payment amount must be greater than zero.', 400);
    }

    const newPaidAmount = payable.paidAmount + amount;

    if (newPaidAmount > payable.amount) {
      throw new AppError('Payment amount exceeds remaining balance.', 400);
    }

    return prisma.$transaction(async (tx) => {
      const paymentStatus =
        newPaidAmount >= payable.amount
          ? PaymentStatus.PAID
          : PaymentStatus.PARTIAL;

      return tx.payable.update({
        where: { id },
        data: {
          paidAmount: newPaidAmount,
          paymentStatus,
        },
        include: {
          vendor: { select: { id: true, name: true } },
        },
      });
    });
  }
}

export const payableService = new PayableService();
