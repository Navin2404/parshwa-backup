import { z } from 'zod';

export const createOrderSchema = z.object({
  body: z.object({
    customerId: z.number().int().positive('Customer is required'),
    items: z
      .array(
        z.object({
          productId: z.number().int().positive(),
          quantity: z.number().positive('Quantity must be positive'),
          unitPrice: z.number().min(0, 'Unit price must be positive'),
        }),
      )
      .min(1, 'At least one item is required'),
    deliveryAddress: z.string().optional(),
    deliveryType: z.enum(['IN_HOUSE', 'VENDOR_MANAGED', 'SELF_PICKUP']).optional(),
    notes: z.string().optional(),
    deliveryDate: z.string().optional(),
    status: z.enum(['ENQUIRY', 'PROFORMA_INVOICE']).optional(),
  }),
});

export const updateOrderSchema = z.object({
  body: z.object({
    customerId: z.number().int().positive().optional(),
    deliveryAddress: z.string().optional(),
    deliveryType: z.enum(['IN_HOUSE', 'VENDOR_MANAGED', 'SELF_PICKUP']).optional(),
    notes: z.string().optional(),
    deliveryDate: z.string().optional(),
    discountAmount: z.number().min(0).optional(),
  }),
});

export const updateOrderStatusSchema = z.object({
  body: z.object({
    status: z.enum([
      'ENQUIRY',
      'PROFORMA_INVOICE',
      'PURCHASE_ORDER',
      'IN_PRODUCTION',
      'READY_FOR_DISPATCH',
      'DISPATCHED',
      'DELIVERED',
      'CANCELLED',
    ]),
  }),
});
