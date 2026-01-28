import axios, {
    AxiosInstance,
    AxiosError,
    InternalAxiosRequestConfig,
    AxiosResponse,
} from 'axios';
import ENV, { API_ENDPOINTS, storage, STORAGE_KEYS, logger } from '@/utils/config';
import type { APIResponse, APIError } from '@/types';

/**
 * Create Axios instance with default configuration
 */
const createAxiosInstance = (): AxiosInstance => {
    const instance = axios.create({
        baseURL: ENV.API_BASE_URL,
        timeout: ENV.API_TIMEOUT,
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
    });

    return instance;
};

export const apiClient = createAxiosInstance();

/**
 * Request interceptor - Add auth token
 */
apiClient.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        try {
            const token = storage.getString(STORAGE_KEYS.ACCESS_TOKEN);

            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }

            logger.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);

            return config;
        } catch (error) {
            logger.error('Request interceptor error:', error);
            return config;
        }
    },
    (error: AxiosError) => {
        logger.error('Request error:', error);
        return Promise.reject(error);
    },
);

/**
 * Response interceptor - Handle token refresh and errors
 */
let isRefreshing = false;
let refreshSubscribers: Array<(token: string) => void> = [];

const subscribeTokenRefresh = (callback: (token: string) => void) => {
    refreshSubscribers.push(callback);
};

const onTokenRefreshed = (token: string) => {
    refreshSubscribers.forEach(callback => callback(token));
    refreshSubscribers = [];
};

apiClient.interceptors.response.use(
    (response: AxiosResponse) => {
        logger.log(`API Response: ${response.status} ${response.config.url}`);
        return response;
    },
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & {
            _retry?: boolean;
        };

        // Handle 401 Unauthorized - Token expired
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                // Wait for token refresh
                return new Promise(resolve => {
                    subscribeTokenRefresh((token: string) => {
                        if (originalRequest.headers) {
                            originalRequest.headers.Authorization = `Bearer ${token}`;
                        }
                        resolve(apiClient(originalRequest));
                    });
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const refreshToken = storage.getString(STORAGE_KEYS.REFRESH_TOKEN);

                if (!refreshToken) {
                    throw new Error('No refresh token available');
                }

                // Attempt token refresh
                const response = await axios.post(
                    `${ENV.API_BASE_URL}${API_ENDPOINTS.AUTH_REFRESH}`,
                    { refreshToken },
                );

                const { accessToken } = response.data.data;

                // Save new token
                storage.set(STORAGE_KEYS.ACCESS_TOKEN, accessToken);

                // Update header and retry
                if (originalRequest.headers) {
                    originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                }

                onTokenRefreshed(accessToken);
                isRefreshing = false;

                return apiClient(originalRequest);
            } catch (refreshError) {
                logger.error('Token refresh failed:', refreshError);
                isRefreshing = false;

                // Clear auth data and redirect to login
                storage.delete(STORAGE_KEYS.ACCESS_TOKEN);
                storage.delete(STORAGE_KEYS.REFRESH_TOKEN);
                storage.delete(STORAGE_KEYS.USER);

                // Dispatch logout event (will be handled by Redux)
                // You can use EventEmitter or similar
                return Promise.reject(refreshError);
            }
        }

        // Handle other errors
        logger.error('API Error:', error.response?.data || error.message);
        return Promise.reject(transformError(error));
    },
);

/**
 * Transform Axios error to APIError
 */
const transformError = (error: AxiosError): APIError => {
    if (error.response) {
        const data = error.response.data as any;
        return {
            message: data?.message || data?.error || 'An error occurred',
            code: data?.code,
            status: error.response.status,
            details: data?.details,
        };
    }

    if (error.request) {
        return {
            message: 'No response from server. Please check your internet connection.',
            code: 'NETWORK_ERROR',
        };
    }

    return {
        message: error.message || 'An unexpected error occurred',
        code: 'UNKNOWN_ERROR',
    };
};

/**
 * Generic API request wrapper
 */
export const apiRequest = async <T = any>(
    method: 'get' | 'post' | 'put' | 'delete' | 'patch',
    url: string,
    data?: any,
    config?: any,
): Promise<APIResponse<T>> => {
    try {
        const response = await apiClient.request<APIResponse<T>>({
            method,
            url,
            data,
            ...config,
        });

        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Convenience methods
 */
export const api = {
    get: <T = any>(url: string, config?: any) =>
        apiRequest<T>('get', url, undefined, config),

    post: <T = any>(url: string, data?: any, config?: any) =>
        apiRequest<T>('post', url, data, config),

    put: <T = any>(url: string, data?: any, config?: any) =>
        apiRequest<T>('put', url, data, config),

    patch: <T = any>(url: string, data?: any, config?: any) =>
        apiRequest<T>('patch', url, data, config),

    delete: <T = any>(url: string, config?: any) =>
        apiRequest<T>('delete', url, undefined, config),
};

export default api;
