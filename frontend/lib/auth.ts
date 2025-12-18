import axios from 'axios';
import api from './api';
import Cookies from 'js-cookie';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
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
  await axios.get(`${API_BASE_URL}/sanctum/csrf-cookie`, {
    withCredentials: true,
  });
};

// Login user
export const login = async (email: string, password: string): Promise<User> => {
  await getCsrfCookie();
  const response = await api.post('/login', { email, password });
  
  // Store token if provided
  if (response.data.token) {
    Cookies.set('auth_token', response.data.token, { expires: 7 });
  }
  
  return response.data.user;
};

// Register user
export const register = async (name: string, email: string, password: string, password_confirmation: string): Promise<User> => {
  await getCsrfCookie();
  const response = await api.post('/register', { name, email, password, password_confirmation });
  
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
