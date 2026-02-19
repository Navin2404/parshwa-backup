'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { ApiResponse } from '../types/api.types';
import { Invoice, CreateInvoicePayload, UpdateInvoicePayload } from '../types/invoice.types';

interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

interface InvoiceListParams {
  search?: string;
  paymentStatus?: string;
  orderId?: number;
  page?: number;
  limit?: number;
}

export function useInvoices(params?: InvoiceListParams) {
  return useQuery<PaginatedResponse<Invoice>>({
    queryKey: ['invoices', params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Invoice>>(
        API_ENDPOINTS.INVOICES.BASE,
        { params },
      );
      return data;
    },
  });
}

export function useInvoice(id: number) {
  return useQuery<Invoice>({
    queryKey: ['invoices', id],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<Invoice>>(
        API_ENDPOINTS.INVOICES.BY_ID(id),
      );
      if (!data.data) throw new Error('Invoice not found');
      return data.data;
    },
    enabled: id > 0,
  });
}

export function useCreateInvoice() {
  const queryClient = useQueryClient();

  return useMutation<Invoice, Error, CreateInvoicePayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<ApiResponse<Invoice>>(
        API_ENDPOINTS.INVOICES.BASE,
        payload,
      );
      if (!data.data) throw new Error('Failed to create invoice');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useUpdateInvoice() {
  const queryClient = useQueryClient();

  return useMutation<Invoice, Error, { id: number; data: UpdateInvoicePayload }>({
    mutationFn: async ({ id, data: payload }) => {
      const { data } = await apiClient.patch<ApiResponse<Invoice>>(
        API_ENDPOINTS.INVOICES.BY_ID(id),
        payload,
      );
      if (!data.data) throw new Error('Failed to update invoice');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
