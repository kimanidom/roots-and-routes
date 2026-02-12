// Authentication Service
import api, { apiGet, apiPost } from './api';
import type { User, AuthResponse, LoginParams, RegisterParams } from '@/types';

// Login
export const login = async (params: LoginParams): Promise<AuthResponse> => {
  const response = await apiPost<AuthResponse>('/auth/login', params);
  
  // Store token in localStorage
  if (typeof window !== 'undefined' && response.token) {
    localStorage.setItem('auth_token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
  }
  
  return response;
};

// Register
export const register = async (params: RegisterParams): Promise<AuthResponse> => {
  const response = await apiPost<AuthResponse>('/auth/register', params);
  
  // Store token in localStorage
  if (typeof window !== 'undefined' && response.token) {
    localStorage.setItem('auth_token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
  }
  
  return response;
};

// Logout
export const logout = async (): Promise<void> => {
  try {
    await apiPost('/auth/logout');
  } finally {
    // Always clear local storage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
  }
};

// Get current user
export const getCurrentUser = async (): Promise<User> => {
  const response = await apiGet<User>('/auth/me');
  return response;
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('auth_token');
};

// Get stored user
export const getStoredUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr) as User;
  } catch {
    return null;
  }
};

// Update profile
export const updateProfile = async (data: Partial<User>): Promise<User> => {
  const response = await apiPatch<User>('/auth/profile', data);
  return response;
};

// Change password
export const changePassword = async (data: {
  currentPassword: string;
  newPassword: string;
}): Promise<{ message: string }> => {
  const response = await apiPost<{ message: string }>('/auth/change-password', data);
  return response;
};

// Forgot password
export const forgotPassword = async (email: string): Promise<{ message: string }> => {
  const response = await apiPost<{ message: string }>('/auth/forgot-password', { email });
  return response;
};

// Reset password
export const resetPassword = async (data: {
  token: string;
  password: string;
}): Promise<{ message: string }> => {
  const response = await apiPost<{ message: string }>('/auth/reset-password', data);
  return response;
};

