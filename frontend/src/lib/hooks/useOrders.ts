'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { ApiResponse } from '../types/api.types';
import {
  Order,
  OrderStatus,
  PaymentStatus,
  CreateOrderPayload,
  UpdateOrderPayload,
  UpdateOrderStatusPayload,
} from '../types/order.types';

interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

interface OrderListParams {
  search?: string;
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  customerId?: number;
  page?: number;
  limit?: number;
}

export function useOrders(params?: OrderListParams) {
  return useQuery<PaginatedResponse<Order>>({
    queryKey: ['orders', params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Order>>(
        API_ENDPOINTS.ORDERS.BASE,
        { params },
      );
      return data;
    },
  });
}

export function useOrder(id: number) {
  return useQuery<Order>({
    queryKey: ['orders', id],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<Order>>(
        API_ENDPOINTS.ORDERS.BY_ID(id),
      );
      if (!data.data) throw new Error('Order not found');
      return data.data;
    },
    enabled: id > 0,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation<Order, Error, CreateOrderPayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<ApiResponse<Order>>(
        API_ENDPOINTS.ORDERS.BASE,
        payload,
      );
      if (!data.data) throw new Error('Failed to create order');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useUpdateOrder() {
  const queryClient = useQueryClient();

  return useMutation<Order, Error, { id: number; data: UpdateOrderPayload }>({
    mutationFn: async ({ id, data: payload }) => {
      const { data } = await apiClient.patch<ApiResponse<Order>>(
        API_ENDPOINTS.ORDERS.BY_ID(id),
        payload,
      );
      if (!data.data) throw new Error('Failed to update order');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation<Order, Error, UpdateOrderStatusPayload>({
    mutationFn: async ({ id, status }) => {
      const { data } = await apiClient.patch<ApiResponse<Order>>(
        API_ENDPOINTS.ORDERS.STATUS(id),
        { status },
      );
      if (!data.data) throw new Error('Failed to update order status');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useDeleteOrder() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: async (id) => {
      await apiClient.delete(API_ENDPOINTS.ORDERS.BY_ID(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
