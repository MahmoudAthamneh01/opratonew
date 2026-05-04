// API Configuration for Oprato Frontend
export const API_CONFIG = {
  // Base URL for the backend API
  // Update this to your actual backend URL
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost/oprato-backend/api',
  
  // API endpoints
  ENDPOINTS: {
    // Authentication
    AUTH: {
      LOGIN: '/auth?action=login',
      REGISTER: '/auth?action=register',
      LOGOUT: '/auth?action=logout',
      ME: '/auth?action=me',
      UPDATE_PROFILE: '/auth?action=profile',
      CHANGE_PASSWORD: '/auth?action=change-password',
    },
    
    // AI Assistant
    AI: {
      GENERATE_MANUAL: '/ai?action=generate-manual',
      GENERATE_RECIPE: '/ai?action=generate-recipe',
      IMPROVE_CONTENT: '/ai?action=improve-content',
      ASK_QUESTION: '/ai?action=ask-question',
    },
    
    // Recipes
    RECIPES: {
      LIST: '/recipes',
      GET: (id: number) => `/recipes?id=${id}`,
      CREATE: '/recipes',
      UPDATE: (id: number) => `/recipes?id=${id}`,
      DELETE: (id: number) => `/recipes?id=${id}`,
    },
    
    // Manuals
    MANUALS: {
      LIST: '/manuals',
      GET: (id: number) => `/manuals?id=${id}`,
      CREATE: '/manuals',
      UPDATE: (id: number) => `/manuals?id=${id}`,
      DELETE: (id: number) => `/manuals?id=${id}`,
    },
    
    // Notifications
    NOTIFICATIONS: {
      LIST: '/notifications',
      UPDATE: (id: number) => `/notifications?id=${id}`,
      MARK_ALL_READ: '/notifications?action=mark-all-read',
      DELETE: (id: number) => `/notifications?id=${id}`,
      DELETE_READ: '/notifications?action=delete-read',
      CREATE: '/notifications',
    },
    
    // File Upload
    UPLOAD: {
      UPLOAD: '/upload',
      GET_FILE: '/upload',
      DELETE: '/upload',
    },
    
    // Analytics
    ANALYTICS: {
      DASHBOARD: '/analytics?type=dashboard',
      DETAILED: '/analytics?type=detailed',
      CATEGORIES: '/analytics?type=categories',
    },
    
    // Categories
    CATEGORIES: {
      LIST: '/categories',
      CREATE: '/categories',
      UPDATE: (id: number) => `/categories?id=${id}`,
      DELETE: (id: number) => `/categories?id=${id}`,
    },
    
    // Branches
    BRANCHES: {
      LIST: '/branches',
      GET: (id: number) => `/branches?id=${id}`,
      CREATE: '/branches',
      UPDATE: (id: number) => `/branches?id=${id}`,
      DELETE: (id: number) => `/branches?id=${id}`,
    },
    
    // Users
    USERS: {
      LIST: '/users',
      GET: (id: number) => `/users?id=${id}`,
      CREATE: '/users',
      UPDATE: (id: number) => `/users?id=${id}`,
      DELETE: (id: number) => `/users?id=${id}`,
    },
    
    // Health Check
    HEALTH: '/health',
  },
  
  // Request timeout in milliseconds
  TIMEOUT: 30000,
  
  // Default headers
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

// API Response Types
export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  code?: string;
}

export interface PaginatedResponse<T = any> {
  data: T[];
  pagination: {
    current_page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
}

// Auth token management
export const AuthToken = {
  get: (): string | null => {
    return localStorage.getItem('oprato_token');
  },
  
  set: (token: string): void => {
    localStorage.setItem('oprato_token', token);
  },
  
  remove: (): void => {
    localStorage.removeItem('oprato_token');
  },
  
  getAuthHeader: (): { Authorization: string } | {} => {
    const token = AuthToken.get();
    return token ? { Authorization: `Bearer ${token}` } : {};
  },
};

// API Helper class
export class ApiClient {
  private baseURL: string;
  
  constructor(baseURL = API_CONFIG.BASE_URL) {
    this.baseURL = baseURL;
  }
  
  private async request<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<APIResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        ...API_CONFIG.DEFAULT_HEADERS,
        ...AuthToken.getAuthHeader(),
        ...options.headers,
      },
      ...options,
    };
    
    try {
      const response = await fetch(url, defaultOptions);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }
  
  // HTTP Methods
  async get<T = any>(endpoint: string, params?: Record<string, any>): Promise<APIResponse<T>> {
    const url = params ? `${endpoint}?${new URLSearchParams(params).toString()}` : endpoint;
    return this.request<T>(url, { method: 'GET' });
  }
  
  async post<T = any>(endpoint: string, data?: any): Promise<APIResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }
  
  async put<T = any>(endpoint: string, data?: any): Promise<APIResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }
  
  async delete<T = any>(endpoint: string): Promise<APIResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
  
  // File upload method
  async uploadFile(file: File, type: string = 'general'): Promise<APIResponse<any>> {
    const formData = new FormData();
    formData.append('file', file);
    
    return this.request(`${API_CONFIG.ENDPOINTS.UPLOAD.UPLOAD}?type=${type}`, {
      method: 'POST',
      headers: {
        ...AuthToken.getAuthHeader(),
        // Don't set Content-Type for FormData, let browser set it
      },
      body: formData,
    });
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

// Utility functions for common API operations
export const AuthAPI = {
  login: (email: string, password: string) =>
    apiClient.post(API_CONFIG.ENDPOINTS.AUTH.LOGIN, { email, password }),
  
  register: (userData: any) =>
    apiClient.post(API_CONFIG.ENDPOINTS.AUTH.REGISTER, userData),
  
  logout: () =>
    apiClient.post(API_CONFIG.ENDPOINTS.AUTH.LOGOUT),
  
  getCurrentUser: () =>
    apiClient.get(API_CONFIG.ENDPOINTS.AUTH.ME),
  
  updateProfile: (data: any) =>
    apiClient.put(API_CONFIG.ENDPOINTS.AUTH.UPDATE_PROFILE, data),
  
  changePassword: (currentPassword: string, newPassword: string) =>
    apiClient.post(API_CONFIG.ENDPOINTS.AUTH.CHANGE_PASSWORD, {
      current_password: currentPassword,
      new_password: newPassword,
    }),
};

export const RecipesAPI = {
  getRecipes: (params?: any) =>
    apiClient.get(API_CONFIG.ENDPOINTS.RECIPES.LIST, params),
  
  getRecipe: (id: number) =>
    apiClient.get(API_CONFIG.ENDPOINTS.RECIPES.GET(id)),
  
  createRecipe: (data: any) =>
    apiClient.post(API_CONFIG.ENDPOINTS.RECIPES.CREATE, data),
  
  updateRecipe: (id: number, data: any) =>
    apiClient.put(API_CONFIG.ENDPOINTS.RECIPES.UPDATE(id), data),
  
  deleteRecipe: (id: number) =>
    apiClient.delete(API_CONFIG.ENDPOINTS.RECIPES.DELETE(id)),
};

export const ManualsAPI = {
  getManuals: (params?: any) =>
    apiClient.get(API_CONFIG.ENDPOINTS.MANUALS.LIST, params),
  
  getManual: (id: number) =>
    apiClient.get(API_CONFIG.ENDPOINTS.MANUALS.GET(id)),
  
  createManual: (data: any) =>
    apiClient.post(API_CONFIG.ENDPOINTS.MANUALS.CREATE, data),
  
  updateManual: (id: number, data: any) =>
    apiClient.put(API_CONFIG.ENDPOINTS.MANUALS.UPDATE(id), data),
  
  deleteManual: (id: number) =>
    apiClient.delete(API_CONFIG.ENDPOINTS.MANUALS.DELETE(id)),
};

export const NotificationsAPI = {
  getNotifications: (params?: any) =>
    apiClient.get(API_CONFIG.ENDPOINTS.NOTIFICATIONS.LIST, params),
  
  markAsRead: (id: number, isRead = true) =>
    apiClient.put(API_CONFIG.ENDPOINTS.NOTIFICATIONS.UPDATE(id), { is_read: isRead }),
  
  markAllAsRead: () =>
    apiClient.put(API_CONFIG.ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ),
  
  deleteNotification: (id: number) =>
    apiClient.delete(API_CONFIG.ENDPOINTS.NOTIFICATIONS.DELETE(id)),
  
  deleteReadNotifications: () =>
    apiClient.delete(API_CONFIG.ENDPOINTS.NOTIFICATIONS.DELETE_READ),
};

export const AIAPI = {
  generateManual: (prompt: string, language = 'en', type = 'manual') =>
    apiClient.post(API_CONFIG.ENDPOINTS.AI.GENERATE_MANUAL, { prompt, language, type }),
  
  generateRecipe: (ingredients: string[], cuisine = '', language = 'en') =>
    apiClient.post(API_CONFIG.ENDPOINTS.AI.GENERATE_RECIPE, { ingredients, cuisine, language }),
  
  improveContent: (content: string, language = 'en', focus = 'clarity') =>
    apiClient.post(API_CONFIG.ENDPOINTS.AI.IMPROVE_CONTENT, { content, language, focus }),
  
  askQuestion: (question: string, context = '', language = 'en') =>
    apiClient.post(API_CONFIG.ENDPOINTS.AI.ASK_QUESTION, { question, context, language }),
};

export const AnalyticsAPI = {
  getDashboardAnalytics: () =>
    apiClient.get(API_CONFIG.ENDPOINTS.ANALYTICS.DASHBOARD),
  
  getDetailedAnalytics: (params?: any) =>
    apiClient.get(API_CONFIG.ENDPOINTS.ANALYTICS.DETAILED, params),
  
  getCategoryAnalytics: () =>
    apiClient.get(API_CONFIG.ENDPOINTS.ANALYTICS.CATEGORIES),
};
