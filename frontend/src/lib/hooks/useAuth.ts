'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { apiClient } from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { AuthUser } from '../types/user.types';
import { ApiResponse } from '../types/api.types';
import { ROLE_DEFAULT_ROUTE } from '../constants/routes';

// ─────────────────────────────────────────────
// Fetch current user
// ─────────────────────────────────────────────
async function fetchMe(): Promise<AuthUser> {
  const { data } = await apiClient.get<ApiResponse<AuthUser>>(API_ENDPOINTS.AUTH.ME);
  if (!data.data) throw new Error('No user data');
  return data.data;
}

// ─────────────────────────────────────────────
// Login mutation
// ─────────────────────────────────────────────
async function loginRequest(credentials: {
  email: string;
  password: string;
}): Promise<{ token: string; user: AuthUser }> {
  const { data } = await apiClient.post<ApiResponse<{ token: string; user: AuthUser }>>(
    API_ENDPOINTS.AUTH.LOGIN,
    credentials,
  );
  if (!data.data) throw new Error('No data returned');
  return data.data;
}

// ─────────────────────────────────────────────
// useAuth Hook
// ─────────────────────────────────────────────
export function useAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery<AuthUser>({
    queryKey: ['auth', 'me'],
    queryFn: fetchMe,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!Cookies.get('token'),
  });

  const loginMutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      Cookies.set('token', data.token, { expires: 7, sameSite: 'strict' });
      queryClient.setQueryData(['auth', 'me'], data.user);
      const redirectTo = ROLE_DEFAULT_ROUTE[data.user.role];
      router.push(redirectTo);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    },
    onSettled: () => {
      Cookies.remove('token');
      queryClient.clear();
      router.push('/login');
    },
  });

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    error,
    login: loginMutation.mutateAsync,
    loginLoading: loginMutation.isPending,
    loginError: loginMutation.error,
    logout: logoutMutation.mutate,
    logoutLoading: logoutMutation.isPending,
  };
}
