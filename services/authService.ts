import api from '@/lib/axios';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin?: boolean;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
}

export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const response = await api.post('/api/auth/login', credentials);
  return response.data;
};

export const signupUser = async (credentials: SignupCredentials): Promise<LoginResponse> => {
  const response = await api.post('/api/auth/signup', credentials);
  return response.data;
};

export const refreshToken = async (): Promise<LoginResponse> => {
  const response = await api.post('/api/auth/refresh');
  return response.data;
};

export const logoutUser = async (): Promise<void> => {
  await api.post('/api/auth/logout');
};