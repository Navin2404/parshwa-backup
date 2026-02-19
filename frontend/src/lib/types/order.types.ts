import { Customer } from './customer.types';
import { Product } from './product.types';

export type OrderStatus =
  | 'ENQUIRY'
  | 'PROFORMA_INVOICE'
  | 'PURCHASE_ORDER'
  | 'IN_PRODUCTION'
  | 'READY_FOR_DISPATCH'
  | 'DISPATCHED'
  | 'DELIVERED'
  | 'CANCELLED';

export type PaymentStatus = 'PENDING' | 'PARTIAL' | 'PAID' | 'OVERDUE';

export type DeliveryType = 'IN_HOUSE' | 'VENDOR_MANAGED' | 'SELF_PICKUP';

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  product?: Product;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  customerId: number;
  customer?: Customer;
  items: OrderItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  paidAmount: number;
  deliveryAddress: string | null;
  deliveryType: DeliveryType;
  notes: string | null;
  deliveryDate: string | null;
  deliveredAt: string | null;
  otpCode: string | null;
  otpVerified: boolean;
  createdById: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderItemPayload {
  productId: number;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderPayload {
  customerId: number;
  items: CreateOrderItemPayload[];
  deliveryAddress?: string;
  deliveryType?: DeliveryType;
  notes?: string;
  deliveryDate?: string;
  discountAmount?: number;
}

export interface UpdateOrderPayload extends Partial<CreateOrderPayload> {}

export interface UpdateOrderStatusPayload {
  id: number;
  status: OrderStatus;
}
