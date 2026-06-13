/**
 * Global helper to safely extract an error message from a caught unknown error
 */
const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  return String(error);
};

/**
 * Common configuration for API base paths and client-side token fetching
 */
const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:5000/api';

const getAuthHeaders = (isFormData: boolean): HeadersInit => {
  const headers: Record<string, string> = {};

  // If the body payload is a FormData instance, do NOT set the application/json Content-Type.
  // This allows the browser to automatically compute and set the proper multipart/form-data boundary headers.
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return headers;
};

/**
 * Universal fetch wrapper executing HTTP requests, handling headers, and parsing errors.
 */
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  const isFormData = options.body instanceof FormData;
  
  const config: RequestInit = {
    ...options,
    headers: {
      ...getAuthHeaders(isFormData),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);

    // Parse JSON safely if response body is present
    const contentType = response.headers.get('content-type');
    let data: any = null;
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    }

    if (!response.ok) {
      const errorMessage = data?.message || `HTTP error! status: ${response.status}`;
      throw new Error(errorMessage);
    }

    return data as T;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

/**
 * Reusable helper functions for HTTP verbs
 */
export async function apiGet<T>(endpoint: string, options?: Omit<RequestInit, 'method'>): Promise<T> {
  return request<T>(endpoint, { ...options, method: 'GET' });
}

export async function apiPost<T, U = any>(endpoint: string, body: U, options?: Omit<RequestInit, 'method' | 'body'>): Promise<T> {
  const isFormData = body instanceof FormData;
  return request<T>(endpoint, {
    ...options,
    method: 'POST',
    body: isFormData ? (body as unknown as FormData) : JSON.stringify(body),
  });
}

export async function apiPut<T, U = any>(endpoint: string, body: U, options?: Omit<RequestInit, 'method' | 'body'>): Promise<T> {
  const isFormData = body instanceof FormData;
  return request<T>(endpoint, {
    ...options,
    method: 'PUT',
    body: isFormData ? (body as unknown as FormData) : JSON.stringify(body),
  });
}

export async function apiDelete<T>(endpoint: string, options?: Omit<RequestInit, 'method'>): Promise<T> {
  return request<T>(endpoint, { ...options, method: 'DELETE' });
}