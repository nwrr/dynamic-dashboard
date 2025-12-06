import axios from "axios";
import type { DashboardConfig, Widget } from "@/types/dashboard";

// Configure axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor for authentication token if needed
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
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
    if (error.response?.status === 401) {
      // Handle unauthorized access
      console.error("Unauthorized access");
    }
    return Promise.reject(error);
  }
);

export interface SaveDashboardPayload {
  pageId: string;
  pageName: string;
  widgets: Widget[];
}

export interface SaveDashboardResponse {
  success: boolean;
  message: string;
  data?: {
    id: string;
    pageId: string;
    savedAt: string;
  };
}

export interface LoadDashboardResponse {
  success: boolean;
  data?: DashboardConfig;
  message?: string;
}

/**
 * Save dashboard configuration for a specific page
 */
export const saveDashboardPage = async (
  payload: SaveDashboardPayload
): Promise<SaveDashboardResponse> => {
  try {
    const response = await api.post<SaveDashboardResponse>(
      "/dashboard/save",
      payload
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || "Failed to save dashboard"
      );
    }
    throw error;
  }
};

/**
 * Save entire dashboard configuration
 */
export const saveDashboardConfig = async (
  config: DashboardConfig
): Promise<SaveDashboardResponse> => {
  try {
    const response = await api.post<SaveDashboardResponse>(
      "/dashboard/save-config",
      config
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || "Failed to save dashboard configuration"
      );
    }
    throw error;
  }
};

/**
 * Load dashboard configuration
 */
export const loadDashboardConfig = async (): Promise<LoadDashboardResponse> => {
  try {
    const response = await api.get<LoadDashboardResponse>("/dashboard/config");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || "Failed to load dashboard"
      );
    }
    throw error;
  }
};

/**
 * Load dashboard page by ID
 */
export const loadDashboardPage = async (
  pageId: string
): Promise<LoadDashboardResponse> => {
  try {
    const response = await api.get<LoadDashboardResponse>(
      `/dashboard/page/${pageId}`
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || "Failed to load dashboard page"
      );
    }
    throw error;
  }
};

/**
 * Delete a dashboard page
 */
export const deleteDashboardPage = async (
  pageId: string
): Promise<SaveDashboardResponse> => {
  try {
    const response = await api.delete<SaveDashboardResponse>(
      `/dashboard/page/${pageId}`
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || "Failed to delete dashboard page"
      );
    }
    throw error;
  }
};

export default api;
