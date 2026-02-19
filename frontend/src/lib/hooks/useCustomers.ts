'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { ApiResponse } from '../types/api.types';
import { Customer, CreateCustomerPayload, UpdateCustomerPayload } from '../types/customer.types';

interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

interface CustomerListParams {
  search?: string;
  page?: number;
  limit?: number;
}

export function useCustomers(params?: CustomerListParams) {
  return useQuery<PaginatedResponse<Customer>>({
    queryKey: ['customers', params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Customer>>(
        API_ENDPOINTS.CUSTOMERS.BASE,
        { params },
      );
      return data;
    },
  });
}

export function useCustomer(id: number) {
  return useQuery<Customer>({
    queryKey: ['customers', id],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<Customer>>(
        API_ENDPOINTS.CUSTOMERS.BY_ID(id),
      );
      if (!data.data) throw new Error('Customer not found');
      return data.data;
    },
    enabled: id > 0,
  });
}

export function useCreateCustomer() {
  const queryClient = useQueryClient();

  return useMutation<Customer, Error, CreateCustomerPayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<ApiResponse<Customer>>(
        API_ENDPOINTS.CUSTOMERS.BASE,
        payload,
      );
      if (!data.data) throw new Error('Failed to create customer');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
    },
  });
}

export function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation<Customer, Error, { id: number; data: UpdateCustomerPayload }>({
    mutationFn: async ({ id, data: payload }) => {
      const { data } = await apiClient.patch<ApiResponse<Customer>>(
        API_ENDPOINTS.CUSTOMERS.BY_ID(id),
        payload,
      );
      if (!data.data) throw new Error('Failed to update customer');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
    },
  });
}

export function useDeleteCustomer() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: async (id) => {
      await apiClient.delete(API_ENDPOINTS.CUSTOMERS.BY_ID(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
    },
  });
}
