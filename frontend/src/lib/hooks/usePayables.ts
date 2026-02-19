'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { ApiResponse } from '../types/api.types';
import { Payable, CreatePayablePayload, UpdatePayablePayload, RecordPaymentPayload } from '../types/payable.types';

interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

interface PayableListParams {
  search?: string;
  vendorId?: number;
  paymentStatus?: string;
  page?: number;
  limit?: number;
}

export function usePayables(params?: PayableListParams) {
  return useQuery<PaginatedResponse<Payable>>({
    queryKey: ['payables', params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Payable>>(
        API_ENDPOINTS.PAYABLES.BASE,
        { params },
      );
      return data;
    },
  });
}

export function usePayable(id: number) {
  return useQuery<Payable>({
    queryKey: ['payables', id],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<Payable>>(
        API_ENDPOINTS.PAYABLES.BY_ID(id),
      );
      if (!data.data) throw new Error('Payable not found');
      return data.data;
    },
    enabled: id > 0,
  });
}

export function useCreatePayable() {
  const queryClient = useQueryClient();

  return useMutation<Payable, Error, CreatePayablePayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<ApiResponse<Payable>>(
        API_ENDPOINTS.PAYABLES.BASE,
        payload,
      );
      if (!data.data) throw new Error('Failed to create payable');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payables'] });
    },
  });
}

export function useUpdatePayable() {
  const queryClient = useQueryClient();

  return useMutation<Payable, Error, { id: number; data: UpdatePayablePayload }>({
    mutationFn: async ({ id, data: payload }) => {
      const { data } = await apiClient.patch<ApiResponse<Payable>>(
        API_ENDPOINTS.PAYABLES.BY_ID(id),
        payload,
      );
      if (!data.data) throw new Error('Failed to update payable');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payables'] });
    },
  });
}

export function useRecordPayment() {
  const queryClient = useQueryClient();

  return useMutation<Payable, Error, RecordPaymentPayload>({
    mutationFn: async ({ id, ...payload }) => {
      const { data } = await apiClient.post<ApiResponse<Payable>>(
        API_ENDPOINTS.PAYABLES.PAYMENT(id),
        payload,
      );
      if (!data.data) throw new Error('Failed to record payment');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payables'] });
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
  });
}
