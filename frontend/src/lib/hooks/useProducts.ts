'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { ApiResponse } from '../types/api.types';
import { Product, ProductCategory, CreateProductPayload, UpdateProductPayload } from '../types/product.types';

interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

interface ProductListParams {
  search?: string;
  category?: ProductCategory;
  page?: number;
  limit?: number;
}

export function useProducts(params?: ProductListParams) {
  return useQuery<PaginatedResponse<Product>>({
    queryKey: ['products', params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Product>>(
        API_ENDPOINTS.PRODUCTS.BASE,
        { params },
      );
      return data;
    },
  });
}

export function useProduct(id: number) {
  return useQuery<Product>({
    queryKey: ['products', id],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<Product>>(
        API_ENDPOINTS.PRODUCTS.BY_ID(id),
      );
      if (!data.data) throw new Error('Product not found');
      return data.data;
    },
    enabled: id > 0,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation<Product, Error, CreateProductPayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<ApiResponse<Product>>(
        API_ENDPOINTS.PRODUCTS.BASE,
        payload,
      );
      if (!data.data) throw new Error('Failed to create product');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation<Product, Error, { id: number; data: UpdateProductPayload }>({
    mutationFn: async ({ id, data: payload }) => {
      const { data } = await apiClient.patch<ApiResponse<Product>>(
        API_ENDPOINTS.PRODUCTS.BY_ID(id),
        payload,
      );
      if (!data.data) throw new Error('Failed to update product');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: async (id) => {
      await apiClient.delete(API_ENDPOINTS.PRODUCTS.BY_ID(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}
