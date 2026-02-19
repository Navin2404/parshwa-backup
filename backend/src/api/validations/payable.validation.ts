import { z } from 'zod';

export const createPayableSchema = z.object({
  body: z.object({
    vendorId: z.number().int().positive('Vendor is required'),
    description: z.string().min(1, 'Description is required').max(500),
    amount: z.number().positive('Amount must be positive'),
    dueDate: z.string().min(1, 'Due date is required'),
    reference: z.string().max(100).optional(),
  }),
});

export const updatePayableSchema = z.object({
  body: z.object({
    description: z.string().max(500).optional(),
    amount: z.number().positive().optional(),
    dueDate: z.string().optional(),
    reference: z.string().max(100).optional(),
    paymentStatus: z.enum(['PENDING', 'PARTIAL', 'PAID', 'OVERDUE']).optional(),
  }),
});

export const recordPaymentSchema = z.object({
  body: z.object({
    amount: z.number().positive('Payment amount must be positive'),
  }),
});
