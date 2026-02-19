import { Vendor } from './vendor.types';

export type ProductCategory = 'PLYWOOD' | 'GLASS' | 'VENEER' | 'LAMINATE' | 'HARDWARE' | 'OTHER';

export interface ProductImage {
  id: number;
  url: string;
  alt: string | null;
  isPrimary: boolean;
  productId: number;
}

export interface Product {
  id: number;
  name: string;
  sku: string;
  category: ProductCategory;
  brand: string | null;
  unit: string;
  description: string | null;
  mrp: number;
  sellingPrice: number;
  costPrice: number;
  minStock: number;
  currentStock: number;
  vendorId: number | null;
  vendor?: Vendor;
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export type CreateProductPayload = Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'vendor' | 'images'> & {
  images?: Omit<ProductImage, 'id' | 'productId'>[];
};

export type UpdateProductPayload = Partial<CreateProductPayload>;
