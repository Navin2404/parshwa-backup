'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { ApiResponse } from '../types/api.types';
import { DashboardStats, SalesReport, SalesReportParams, InventoryReport } from '../types/report.types';

export function useDashboardStats() {
  return useQuery<DashboardStats>({
    queryKey: ['reports', 'dashboard'],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<DashboardStats>>(
        API_ENDPOINTS.REPORTS.DASHBOARD,
      );
      if (!data.data) throw new Error('Failed to fetch dashboard stats');
      return data.data;
    },
  });
}

export function useSalesReport(params?: SalesReportParams) {
  return useQuery<SalesReport>({
    queryKey: ['reports', 'sales', params],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<SalesReport>>(
        API_ENDPOINTS.REPORTS.SALES,
        { params },
      );
      if (!data.data) throw new Error('Failed to fetch sales report');
      return data.data;
    },
  });
}

export function useInventoryReport() {
  return useQuery<InventoryReport>({
    queryKey: ['reports', 'inventory'],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<InventoryReport>>(
        API_ENDPOINTS.REPORTS.INVENTORY,
      );
      if (!data.data) throw new Error('Failed to fetch inventory report');
      return data.data;
    },
  });
}
