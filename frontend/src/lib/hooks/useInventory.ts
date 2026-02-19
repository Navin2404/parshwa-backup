'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { ApiResponse } from '../types/api.types';
import { InventoryMovement, MovementType, AdjustStockPayload } from '../types/inventory.types';

interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

interface InventoryMovementParams {
  productId?: number;
  type?: MovementType;
  page?: number;
  limit?: number;
}

export function useInventoryMovements(params?: InventoryMovementParams) {
  return useQuery<PaginatedResponse<InventoryMovement>>({
    queryKey: ['inventory', 'movements', params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<InventoryMovement>>(
        API_ENDPOINTS.INVENTORY.MOVEMENTS,
        { params },
      );
      return data;
    },
  });
}

export function useAdjustStock() {
  const queryClient = useQueryClient();

  return useMutation<InventoryMovement, Error, AdjustStockPayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<ApiResponse<InventoryMovement>>(
        API_ENDPOINTS.INVENTORY.ADJUST,
        payload,
      );
      if (!data.data) throw new Error('Failed to adjust stock');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}
