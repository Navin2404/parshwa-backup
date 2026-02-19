import { Product } from './product.types';

export type MovementType = 'IN' | 'OUT' | 'ADJUSTMENT';

export interface InventoryMovement {
  id: number;
  type: MovementType;
  quantity: number;
  note: string | null;
  reference: string | null;
  productId: number;
  product?: Product;
  createdAt: string;
}

export interface AdjustStockPayload {
  productId: number;
  type: MovementType;
  quantity: number;
  note?: string;
  reference?: string;
}
