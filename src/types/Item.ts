/**
 * Type definitions for Item
 * Shared types used across the frontend application
 */

export interface Item {
  _id: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ItemFormData {
  title: string;
  description: string;
  category: string;
  completed: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  count?: number;
}

export interface FilterOptions {
  search?: string;
  category?: string;
  completed?: boolean | 'all';
}
