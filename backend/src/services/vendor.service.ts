import { VendorStatus } from '@prisma/client';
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
  status?: VendorStatus;
  page?: number;
  limit?: number;
}

export class VendorService {
  async getAll(params: GetAllParams): Promise<PaginatedResult<any>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (params.search) {
      where.OR = [
        { name: { contains: params.search } },
        { contactPerson: { contains: params.search } },
        { phone: { contains: params.search } },
        { email: { contains: params.search } },
      ];
    }

    if (params.status) {
      where.status = params.status;
    }

    const [data, total] = await Promise.all([
      prisma.vendor.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: { select: { products: true } },
        },
      }),
      prisma.vendor.count({ where }),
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
    const vendor = await prisma.vendor.findUnique({
      where: { id },
      include: {
        _count: { select: { products: true, payables: true } },
      },
    });

    if (!vendor) {
      throw new AppError('Vendor not found.', 404);
    }

    return vendor;
  }

  async create(data: {
    name: string;
    contactPerson?: string;
    email?: string;
    phone: string;
    address?: string;
    city?: string;
    gstNumber?: string;
    panNumber?: string;
    bankName?: string;
    bankAccount?: string;
    bankIfsc?: string;
    rating?: number;
    status?: VendorStatus;
  }) {
    return prisma.vendor.create({ data });
  }

  async update(
    id: number,
    data: {
      name?: string;
      contactPerson?: string;
      email?: string;
      phone?: string;
      address?: string;
      city?: string;
      gstNumber?: string;
      panNumber?: string;
      bankName?: string;
      bankAccount?: string;
      bankIfsc?: string;
      rating?: number;
      status?: VendorStatus;
    },
  ) {
    const vendor = await prisma.vendor.findUnique({ where: { id } });
    if (!vendor) {
      throw new AppError('Vendor not found.', 404);
    }

    return prisma.vendor.update({ where: { id }, data });
  }

  async delete(id: number) {
    const vendor = await prisma.vendor.findUnique({ where: { id } });
    if (!vendor) {
      throw new AppError('Vendor not found.', 404);
    }

    return prisma.vendor.update({
      where: { id },
      data: { status: VendorStatus.INACTIVE },
    });
  }
}

export const vendorService = new VendorService();
