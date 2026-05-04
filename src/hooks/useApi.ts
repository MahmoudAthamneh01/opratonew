import { useState, useEffect } from 'react';
import { apiClient, AuthAPI, AuthToken, APIResponse } from '../config/api';

// User interface
export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  role: 'admin' | 'manager' | 'staff' | 'viewer';
  branch_id?: number;
  branch_name?: string;
  avatar?: string;
  language: 'en' | 'ar';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Auth context interface
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<APIResponse>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<APIResponse>;
  refreshUser: () => Promise<void>;
}

// Custom hook for authentication
export const useAuth = (): AuthContextType => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user && !!AuthToken.get();

  // Initialize auth state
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

  const login = async (email: string, password: string): Promise<APIResponse> => {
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
    // Optionally call logout API
    AuthAPI.logout().catch(console.error);
  };

  const updateProfile = async (data: Partial<User>): Promise<APIResponse> => {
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

  const refreshUser = async (): Promise<void> => {
    try {
      const response = await AuthAPI.getCurrentUser();
      if (response.success && response.data) {
        setUser(response.data);
      }
    } catch (error) {
      console.error('Refresh user error:', error);
    }
  };

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    updateProfile,
    refreshUser,
  };
};

// Custom hook for API calls with loading states
export const useApiCall = <T = any>() => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const call = async (apiFunction: () => Promise<APIResponse<T>>): Promise<T | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiFunction();
      
      if (response.success) {
        return response.data || null;
      } else {
        setError(response.error || 'Unknown error occurred');
        return null;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Network error';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { call, isLoading, error };
};

// Custom hook for paginated data
export const usePaginatedData = <T = any>(
  apiFunction: (params: any) => Promise<APIResponse<any>>,
  initialParams: any = {}
) => {
  const [data, setData] = useState<T[]>([]);
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 20,
    total: 0,
    total_pages: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async (params: any = {}) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiFunction({ ...initialParams, ...params });
      
      if (response.success && response.data) {
        setData(response.data.data || []);
        setPagination(response.data.pagination || pagination);
      } else {
        setError(response.error || 'Failed to fetch data');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Network error';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMore = () => {
    if (pagination.current_page < pagination.total_pages) {
      fetchData({ page: pagination.current_page + 1 });
    }
  };

  const refresh = () => {
    fetchData({ page: 1 });
  };

  useEffect(() => {
    fetchData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    data,
    pagination,
    isLoading,
    error,
    fetchData,
    loadMore,
    refresh,
  };
};

// Custom hook for real-time notifications
export const useNotifications = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const { call } = useApiCall();

  const fetchNotifications = async (params: any = {}) => {
    const result = await call(() => 
      apiClient.get('/notifications', params)
    );

    if (result) {
      setNotifications(result.data || []);
      setUnreadCount(result.unread_count || 0);
    }
  };

  const markAsRead = async (id: number) => {
    const result = await call(() => 
      apiClient.put(`/notifications?id=${id}`, { is_read: true })
    );

    if (result) {
      setNotifications(prev => 
        prev.map(n => n.id === id ? { ...n, is_read: true } : n)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
  };

  const markAllAsRead = async () => {
    const result = await call(() => 
      apiClient.put('/notifications?action=mark-all-read')
    );

    if (result) {
      setNotifications(prev => 
        prev.map(n => ({ ...n, is_read: true }))
      );
      setUnreadCount(0);
    }
  };

  const deleteNotification = async (id: number) => {
    const result = await call(() => 
      apiClient.delete(`/notifications?id=${id}`)
    );

    if (result) {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }
  };

  useEffect(() => {
    fetchNotifications();
    
    // Refresh notifications every 30 seconds
    const interval = setInterval(() => {
      fetchNotifications({ unread_only: true });
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return {
    notifications,
    unreadCount,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };
};
