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
  page?: number;
  limit?: number;
}

export class CustomerService {
  async getAll(params: GetAllParams): Promise<PaginatedResult<any>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (params.search) {
      where.OR = [
        { name: { contains: params.search } },
        { company: { contains: params.search } },
        { phone: { contains: params.search } },
        { email: { contains: params.search } },
      ];
    }

    const [data, total] = await Promise.all([
      prisma.customer.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.customer.count({ where }),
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
    const customer = await prisma.customer.findUnique({
      where: { id },
      include: {
        orders: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!customer) {
      throw new AppError('Customer not found.', 404);
    }

    return customer;
  }

  async create(data: {
    name: string;
    company?: string;
    email?: string;
    phone: string;
    address?: string;
    city?: string;
    gstNumber?: string;
    panNumber?: string;
    creditLimit?: number;
  }) {
    return prisma.customer.create({ data });
  }

  async update(
    id: number,
    data: {
      name?: string;
      company?: string;
      email?: string;
      phone?: string;
      address?: string;
      city?: string;
      gstNumber?: string;
      panNumber?: string;
      creditLimit?: number;
    },
  ) {
    const customer = await prisma.customer.findUnique({ where: { id } });
    if (!customer) {
      throw new AppError('Customer not found.', 404);
    }

    return prisma.customer.update({ where: { id }, data });
  }

  async delete(id: number) {
    const customer = await prisma.customer.findUnique({ where: { id } });
    if (!customer) {
      throw new AppError('Customer not found.', 404);
    }

    return prisma.customer.delete({ where: { id } });
  }
}

export const customerService = new CustomerService();
