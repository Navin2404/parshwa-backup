import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required').max(200),
    sku: z.string().min(1, 'SKU is required').max(100),
    category: z.enum(['PLYWOOD', 'GLASS', 'VENEER', 'LAMINATE', 'HARDWARE', 'OTHER']),
    brand: z.string().max(100).optional(),
    unit: z.string().min(1, 'Unit is required').max(20),
    description: z.string().optional(),
    mrp: z.number().min(0, 'MRP must be positive'),
    sellingPrice: z.number().min(0, 'Selling price must be positive'),
    costPrice: z.number().min(0, 'Cost price must be positive'),
    minStock: z.number().min(0).optional(),
    currentStock: z.number().min(0).optional(),
    vendorId: z.number().int().positive().optional(),
  }),
});

export const updateProductSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(200).optional(),
    sku: z.string().min(1).max(100).optional(),
    category: z.enum(['PLYWOOD', 'GLASS', 'VENEER', 'LAMINATE', 'HARDWARE', 'OTHER']).optional(),
    brand: z.string().max(100).optional(),
    unit: z.string().max(20).optional(),
    description: z.string().optional(),
    mrp: z.number().min(0).optional(),
    sellingPrice: z.number().min(0).optional(),
    costPrice: z.number().min(0).optional(),
    minStock: z.number().min(0).optional(),
    currentStock: z.number().min(0).optional(),
    vendorId: z.number().int().positive().optional().nullable(),
  }),
});
