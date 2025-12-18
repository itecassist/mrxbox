import api from './api';
import Cookies from 'js-cookie';

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at?: string;
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

// Get CSRF cookie (required for Laravel Sanctum)
export const getCsrfCookie = async () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
  await api.get(`${API_BASE_URL}/sanctum/csrf-cookie`);
};

// Login user
export const login = async (credentials: LoginCredentials): Promise<User> => {
  await getCsrfCookie();
  const response = await api.post('/login', credentials);
  
  // Store token if provided
  if (response.data.token) {
    Cookies.set('auth_token', response.data.token, { expires: 7 });
  }
  
  return response.data.user;
};

// Register user
export const register = async (data: RegisterData): Promise<User> => {
  await getCsrfCookie();
  const response = await api.post('/register', data);
  
  // Store token if provided
  if (response.data.token) {
    Cookies.set('auth_token', response.data.token, { expires: 7 });
  }
  
  return response.data.user;
};

// Logout user
export const logout = async (): Promise<void> => {
  try {
    await api.post('/logout');
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    Cookies.remove('auth_token');
  }
};

// Get current user
export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const response = await api.get('/user');
    return response.data;
  } catch (error) {
    return null;
  }
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!Cookies.get('auth_token');
};
