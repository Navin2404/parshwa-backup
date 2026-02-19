import { z } from 'zod';

export const createInvoiceSchema = z.object({
  body: z.object({
    orderId: z.number().int().positive('Order is required'),
    amount: z.number().positive('Amount must be positive'),
    dueDate: z.string().min(1, 'Due date is required'),
    notes: z.string().optional(),
  }),
});

export const updateInvoiceSchema = z.object({
  body: z.object({
    amount: z.number().positive().optional(),
    dueDate: z.string().optional(),
    notes: z.string().optional(),
    paymentStatus: z.enum(['PENDING', 'PARTIAL', 'PAID', 'OVERDUE']).optional(),
  }),
});
