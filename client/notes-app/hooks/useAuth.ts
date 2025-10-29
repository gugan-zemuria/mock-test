import { useState, useEffect } from 'react';
import { User } from '../lib/api';
import { getStoredAuth, setStoredAuth, clearStoredAuth } from '../lib/auth';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const auth = getStoredAuth();
      if (auth) {
        setUser(auth.user);
      }
    } catch (error) {
      console.error('Error loading stored auth:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (token: string, refreshToken: string, userData: User) => {
    try {
      setStoredAuth(token, refreshToken, userData);
      setUser(userData);
    } catch (error) {
      console.error('Error during login:', error);
    }
  };

  const logout = () => {
    clearStoredAuth();
    setUser(null);
    // Redirect to login page after logout
    window.location.href = '/login';
  };

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  };
};