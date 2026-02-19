import { z } from 'zod';

export const adjustStockSchema = z.object({
  body: z.object({
    productId: z.number().int().positive('Product is required'),
    type: z.enum(['IN', 'OUT', 'ADJUSTMENT']),
    quantity: z.number().positive('Quantity must be positive'),
    note: z.string().optional(),
    reference: z.string().max(100).optional(),
  }),
});
