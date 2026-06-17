import axios from 'axios';
import { Item, ItemFormData, ApiResponse, FilterOptions } from '../types/Item';

// API base URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for logging (development only)
api.interceptors.request.use(
  (config) => {
    if (import.meta.env.DEV) {
      console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`, config.params);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'An error occurred';
    console.error('API Error:', message);
    return Promise.reject(new Error(message));
  }
);

/**
 * Item API Service
 * Handles all CRUD operations for items
 */
export const itemApi = {
  /**
   * Get all items with optional filters
   */
  getAll: async (filters?: FilterOptions): Promise<ApiResponse<Item[]>> => {
    const params = new URLSearchParams();
    
    if (filters?.search) params.append('search', filters.search);
    if (filters?.category && filters.category !== 'all') {
      params.append('category', filters.category);
    }
    if (filters?.completed !== undefined && filters.completed !== 'all') {
      params.append('completed', String(filters.completed));
    }
    
    const response = await api.get(`/items?${params.toString()}`);
    return response.data;
  },

  /**
   * Get a single item by ID
   */
  getById: async (id: string): Promise<ApiResponse<Item>> => {
    const response = await api.get(`/items/${id}`);
    return response.data;
  },

  /**
   * Create a new item
   */
  create: async (itemData: ItemFormData): Promise<ApiResponse<Item>> => {
    const response = await api.post('/items', itemData);
    return response.data;
  },

  /**
   * Update an existing item
   */
  update: async (id: string, itemData: Partial<ItemFormData>): Promise<ApiResponse<Item>> => {
    const response = await api.put(`/items/${id}`, itemData);
    return response.data;
  },

  /**
   * Delete an item
   */
  delete: async (id: string): Promise<ApiResponse<{}>> => {
    const response = await api.delete(`/items/${id}`);
    return response.data;
  },

  /**
   * Toggle item completion status
   */
  toggleComplete: async (id: string): Promise<ApiResponse<Item>> => {
    const response = await api.patch(`/items/${id}/toggle`);
    return response.data;
  },

  /**
   * Get all unique categories
   */
  getCategories: async (): Promise<ApiResponse<string[]>> => {
    const response = await api.get('/items/categories/all');
    return response.data;
  },
};

/**
 * Health check API
 */
export const healthApi = {
  check: async (): Promise<{ success: boolean; message: string; timestamp: string }> => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;
