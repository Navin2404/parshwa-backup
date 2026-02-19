'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { ApiResponse } from '../types/api.types';
import { Vendor, VendorStatus, CreateVendorPayload, UpdateVendorPayload } from '../types/vendor.types';

interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

interface VendorListParams {
  search?: string;
  status?: VendorStatus;
  page?: number;
  limit?: number;
}

export function useVendors(params?: VendorListParams) {
  return useQuery<PaginatedResponse<Vendor>>({
    queryKey: ['vendors', params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Vendor>>(
        API_ENDPOINTS.VENDORS.BASE,
        { params },
      );
      return data;
    },
  });
}

export function useVendor(id: number) {
  return useQuery<Vendor>({
    queryKey: ['vendors', id],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<Vendor>>(
        API_ENDPOINTS.VENDORS.BY_ID(id),
      );
      if (!data.data) throw new Error('Vendor not found');
      return data.data;
    },
    enabled: id > 0,
  });
}

export function useCreateVendor() {
  const queryClient = useQueryClient();

  return useMutation<Vendor, Error, CreateVendorPayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<ApiResponse<Vendor>>(
        API_ENDPOINTS.VENDORS.BASE,
        payload,
      );
      if (!data.data) throw new Error('Failed to create vendor');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vendors'] });
    },
  });
}

export function useUpdateVendor() {
  const queryClient = useQueryClient();

  return useMutation<Vendor, Error, { id: number; data: UpdateVendorPayload }>({
    mutationFn: async ({ id, data: payload }) => {
      const { data } = await apiClient.patch<ApiResponse<Vendor>>(
        API_ENDPOINTS.VENDORS.BY_ID(id),
        payload,
      );
      if (!data.data) throw new Error('Failed to update vendor');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vendors'] });
    },
  });
}

export function useDeleteVendor() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: async (id) => {
      await apiClient.delete(API_ENDPOINTS.VENDORS.BY_ID(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vendors'] });
    },
  });
}
