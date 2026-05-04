import { useState, useEffect } from 'react';
import { apiClient, AuthAPI, AuthToken } from '../config/api';

// Simple auth hook without complex TypeScript generics
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user && !!AuthToken.get();

  useEffect(() => {
    const initAuth = async () => {
      const token = AuthToken.get();
      if (token) {
        try {
          const response = await AuthAPI.getCurrentUser();
          if (response.success && response.data) {
            setUser(response.data);
          } else {
            AuthToken.remove();
          }
        } catch (error) {
          console.error('Auth initialization error:', error);
          AuthToken.remove();
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await AuthAPI.login(email, password);
      
      if (response.success && response.data) {
        const { user: userData, token } = response.data;
        AuthToken.set(token);
        setUser(userData);
      }
      
      return response;
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: 'فشل في تسجيل الدخول / Login failed'
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    AuthToken.remove();
    setUser(null);
    AuthAPI.logout().catch(console.error);
  };

  const updateProfile = async (data: any) => {
    try {
      const response = await AuthAPI.updateProfile(data);
      
      if (response.success && user) {
        setUser({ ...user, ...data });
      }
      
      return response;
    } catch (error) {
      console.error('Profile update error:', error);
      return {
        success: false,
        error: 'فشل في تحديث الملف الشخصي / Profile update failed'
      };
    }
  };

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    updateProfile,
  };
};
