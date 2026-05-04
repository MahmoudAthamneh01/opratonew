import { useState, useCallback } from 'react';
import { AIAPI, RecipesAPI, ManualsAPI, UsersAPI, BranchesAPI, CategoriesAPI, NotificationsAPI, AnalyticsAPI } from '../config/api';

// Generic API hook for handling common API operations
export function useApi() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const executeRequest = useCallback(async (apiCall) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await apiCall();
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('API Error:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    error,
    executeRequest,
    clearError: () => setError(null),
    // AI API methods
    ai: {
      generateManual: (prompt: string, language?: string) => 
        executeRequest(() => AIAPI.generateManual(prompt, language)),
      generateRecipe: (ingredients: string[], cuisine: string, language?: string) =>
        executeRequest(() => AIAPI.generateRecipe(ingredients, cuisine, language)),
      improveContent: (content: string, type: string, language?: string) =>
        executeRequest(() => AIAPI.improveContent(content, type, language))
    },
    // Recipes API methods
    recipes: {
      getAll: (params?: any) => executeRequest(() => RecipesAPI.getRecipes(params)),
      getById: (id: number) => executeRequest(() => RecipesAPI.getRecipe(id)),
      create: (data: any) => executeRequest(() => RecipesAPI.createRecipe(data)),
      update: (id: number, data: any) => executeRequest(() => RecipesAPI.updateRecipe(id, data)),
      delete: (id: number) => executeRequest(() => RecipesAPI.deleteRecipe(id))
    },
    // Manuals API methods
    manuals: {
      getAll: (params?: any) => executeRequest(() => ManualsAPI.getManuals(params)),
      getById: (id: number) => executeRequest(() => ManualsAPI.getManual(id)),
      create: (data: any) => executeRequest(() => ManualsAPI.createManual(data)),
      update: (id: number, data: any) => executeRequest(() => ManualsAPI.updateManual(id, data)),
      delete: (id: number) => executeRequest(() => ManualsAPI.deleteManual(id))
    },
    // Users API methods
    users: {
      getAll: (params?: any) => executeRequest(() => UsersAPI.getUsers(params)),
      getById: (id: number) => executeRequest(() => UsersAPI.getUser(id)),
      create: (data: any) => executeRequest(() => UsersAPI.createUser(data)),
      update: (id: number, data: any) => executeRequest(() => UsersAPI.updateUser(id, data)),
      delete: (id: number) => executeRequest(() => UsersAPI.deleteUser(id))
    },
    // Branches API methods
    branches: {
      getAll: () => executeRequest(() => BranchesAPI.getBranches()),
      getById: (id: number) => executeRequest(() => BranchesAPI.getBranch(id)),
      create: (data: any) => executeRequest(() => BranchesAPI.createBranch(data)),
      update: (id: number, data: any) => executeRequest(() => BranchesAPI.updateBranch(id, data)),
      delete: (id: number) => executeRequest(() => BranchesAPI.deleteBranch(id))
    },
    // Categories API methods
    categories: {
      getAll: () => executeRequest(() => CategoriesAPI.getCategories()),
      getById: (id: number) => executeRequest(() => CategoriesAPI.getCategory(id)),
      create: (data: any) => executeRequest(() => CategoriesAPI.createCategory(data)),
      update: (id: number, data: any) => executeRequest(() => CategoriesAPI.updateCategory(id, data)),
      delete: (id: number) => executeRequest(() => CategoriesAPI.deleteCategory(id))
    },
    // Notifications API methods
    notifications: {
      getAll: (params?: any) => executeRequest(() => NotificationsAPI.getNotifications(params)),
      markAsRead: (id: number) => executeRequest(() => NotificationsAPI.markAsRead(id)),
      markAllAsRead: () => executeRequest(() => NotificationsAPI.markAllAsRead())
    },
    // Analytics API methods
    analytics: {
      getDashboard: () => executeRequest(() => AnalyticsAPI.getDashboardAnalytics()),
      recordEvent: (data: any) => executeRequest(() => AnalyticsAPI.recordEvent(data))
    }
  };
}
