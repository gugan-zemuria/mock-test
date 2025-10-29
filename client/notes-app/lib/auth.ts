import { User } from './api';

export const getStoredAuth = () => {
  if (typeof window === 'undefined') return null;
  
  const token = localStorage.getItem('token');
  const refreshToken = localStorage.getItem('refreshToken');
  const userStr = localStorage.getItem('user');
  
  if (!token || !refreshToken || !userStr) return null;
  
  try {
    const user = JSON.parse(userStr);
    return { token, refreshToken, user };
  } catch {
    return null;
  }
};

export const setStoredAuth = (token: string, refreshToken: string, user: User) => {
  localStorage.setItem('token', token);
  localStorage.setItem('refreshToken', refreshToken);
  localStorage.setItem('user', JSON.stringify(user));
};

export const clearStoredAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
};

export const isAuthenticated = () => {
  return getStoredAuth() !== null;
};