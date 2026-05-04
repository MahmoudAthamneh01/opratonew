// API Configuration and clients
const API_BASE_URL = 'http://localhost:8000';

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('auth_token');
};

// Base API client with authentication
class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = getAuthToken();
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    const response = await fetch(`${this.baseURL}${endpoint}`, config);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

// Initialize API client
const apiClient = new ApiClient(API_BASE_URL);

// AI API methods
export const AIAPI = {
  generateManual: async (prompt: string, language: string = 'en') => {
    return apiClient.post('/ai.php', {
      action: 'generate_manual',
      prompt,
      language
    });
  },

  generateRecipe: async (ingredients: string[], cuisine: string, language: string = 'en') => {
    return apiClient.post('/ai.php', {
      action: 'generate_recipe',
      ingredients,
      cuisine,
      language
    });
  },

  improveContent: async (content: string, type: string, language: string = 'en') => {
    return apiClient.post('/ai.php', {
      action: 'improve_content',
      content,
      type,
      language
    });
  }
};

// Recipes API methods
export const RecipesAPI = {
  getRecipes: async (params: { limit?: number; offset?: number; category_id?: number } = {}) => {
    const queryParams = new URLSearchParams();
    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.offset) queryParams.append('offset', params.offset.toString());
    if (params.category_id) queryParams.append('category_id', params.category_id.toString());
    
    const endpoint = `/recipes.php${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
    return apiClient.get(endpoint);
  },

  getRecipe: async (id: number) => {
    return apiClient.get(`/recipes.php?id=${id}`);
  },

  createRecipe: async (recipeData: any) => {
    return apiClient.post('/recipes.php', recipeData);
  },

  updateRecipe: async (id: number, recipeData: any) => {
    return apiClient.put(`/recipes.php?id=${id}`, recipeData);
  },

  deleteRecipe: async (id: number) => {
    return apiClient.delete(`/recipes.php?id=${id}`);
  }
};

// Manuals API methods
export const ManualsAPI = {
  getManuals: async (params: { limit?: number; offset?: number; category_id?: number } = {}) => {
    const queryParams = new URLSearchParams();
    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.offset) queryParams.append('offset', params.offset.toString());
    if (params.category_id) queryParams.append('category_id', params.category_id.toString());
    
    const endpoint = `/manuals.php${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
    return apiClient.get(endpoint);
  },

  getManual: async (id: number) => {
    return apiClient.get(`/manuals.php?id=${id}`);
  },

  createManual: async (manualData: any) => {
    return apiClient.post('/manuals.php', manualData);
  },

  updateManual: async (id: number, manualData: any) => {
    return apiClient.put(`/manuals.php?id=${id}`, manualData);
  },

  deleteManual: async (id: number) => {
    return apiClient.delete(`/manuals.php?id=${id}`);
  }
};

// Analytics API methods
export const AnalyticsAPI = {
  getDashboardAnalytics: async () => {
    return apiClient.get('/analytics.php');
  },

  recordEvent: async (eventData: any) => {
    return apiClient.post('/analytics.php', eventData);
  }
};

// Users API methods
export const UsersAPI = {
  getUsers: async (params: { limit?: number; offset?: number; role?: string } = {}) => {
    const queryParams = new URLSearchParams();
    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.offset) queryParams.append('offset', params.offset.toString());
    if (params.role) queryParams.append('role', params.role);
    
    const endpoint = `/users.php${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
    return apiClient.get(endpoint);
  },

  getUser: async (id: number) => {
    return apiClient.get(`/users.php?id=${id}`);
  },

  createUser: async (userData: any) => {
    return apiClient.post('/users.php', userData);
  },

  updateUser: async (id: number, userData: any) => {
    return apiClient.put(`/users.php?id=${id}`, userData);
  },

  deleteUser: async (id: number) => {
    return apiClient.delete(`/users.php?id=${id}`);
  }
};

// Branches API methods
export const BranchesAPI = {
  getBranches: async () => {
    return apiClient.get('/branches.php');
  },

  getBranch: async (id: number) => {
    return apiClient.get(`/branches.php?id=${id}`);
  },

  createBranch: async (branchData: any) => {
    return apiClient.post('/branches.php', branchData);
  },

  updateBranch: async (id: number, branchData: any) => {
    return apiClient.put(`/branches.php?id=${id}`, branchData);
  },

  deleteBranch: async (id: number) => {
    return apiClient.delete(`/branches.php?id=${id}`);
  }
};

// Categories API methods
export const CategoriesAPI = {
  getCategories: async () => {
    return apiClient.get('/categories.php');
  },

  getCategory: async (id: number) => {
    return apiClient.get(`/categories.php?id=${id}`);
  },

  createCategory: async (categoryData: any) => {
    return apiClient.post('/categories.php', categoryData);
  },

  updateCategory: async (id: number, categoryData: any) => {
    return apiClient.put(`/categories.php?id=${id}`, categoryData);
  },

  deleteCategory: async (id: number) => {
    return apiClient.delete(`/categories.php?id=${id}`);
  }
};

// Notifications API methods
export const NotificationsAPI = {
  getNotifications: async (params: { limit?: number; offset?: number; unread_only?: boolean } = {}) => {
    const queryParams = new URLSearchParams();
    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.offset) queryParams.append('offset', params.offset.toString());
    if (params.unread_only) queryParams.append('unread_only', 'true');
    
    const endpoint = `/notifications.php${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
    return apiClient.get(endpoint);
  },

  markAsRead: async (id: number) => {
    return apiClient.put(`/notifications.php?id=${id}`, { is_read: true });
  },

  markAllAsRead: async () => {
    return apiClient.put('/notifications.php', { mark_all_read: true });
  }
};

export { apiClient };
