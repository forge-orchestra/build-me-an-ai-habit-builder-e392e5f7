// lib/apiClient.ts

import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

/**
 * Type representing the API response structure.
 */
type ApiResponse<T> = {
  data: T;
  status: number;
  statusText: string;
};

/**
 * Type representing an error response from the API.
 */
type ApiError = {
  message: string;
  status: number;
};

/**
 * Create an Axios instance with default configuration.
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Handle API errors and return a structured error object.
 * @param error - The error object from Axios.
 * @returns An ApiError object with message and status.
 */
function handleApiError(error: AxiosError): ApiError {
  if (error.response) {
    return {
      message: error.response.data.message || 'An error occurred',
      status: error.response.status,
    };
  }
  return {
    message: error.message,
    status: 500,
  };
}

/**
 * Make a GET request to the specified endpoint.
 * @param endpoint - The API endpoint to request.
 * @returns A promise that resolves to the API response data.
 */
async function get<T>(endpoint: string): Promise<ApiResponse<T>> {
  try {
    const response: AxiosResponse<T> = await apiClient.get(endpoint);
    return {
      data: response.data,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error) {
    throw handleApiError(error as AxiosError);
  }
}

/**
 * Make a POST request to the specified endpoint.
 * @param endpoint - The API endpoint to request.
 * @param data - The data to send in the request body.
 * @returns A promise that resolves to the API response data.
 */
async function post<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
  try {
    const response: AxiosResponse<T> = await apiClient.post(endpoint, data);
    return {
      data: response.data,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error) {
    throw handleApiError(error as AxiosError);
  }
}

/**
 * Make a PUT request to the specified endpoint.
 * @param endpoint - The API endpoint to request.
 * @param data - The data to send in the request body.
 * @returns A promise that resolves to the API response data.
 */
async function put<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
  try {
    const response: AxiosResponse<T> = await apiClient.put(endpoint, data);
    return {
      data: response.data,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error) {
    throw handleApiError(error as AxiosError);
  }
}

/**
 * Make a DELETE request to the specified endpoint.
 * @param endpoint - The API endpoint to request.
 * @returns A promise that resolves to the API response data.
 */
async function del<T>(endpoint: string): Promise<ApiResponse<T>> {
  try {
    const response: AxiosResponse<T> = await apiClient.delete(endpoint);
    return {
      data: response.data,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error) {
    throw handleApiError(error as AxiosError);
  }
}

export { get, post, put, del };