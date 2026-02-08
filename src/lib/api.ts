import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Extended config to include skipAuth
interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  skipAuth?: boolean;
}

interface InternalCustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  skipAuth?: boolean;
  _retry?: boolean;
}

class ApiClient {
  private axiosInstance: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.axiosInstance = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true, // Important for cookies (refreshToken)
    });

    // Request Interceptor
    this.axiosInstance.interceptors.request.use(
      (config: InternalCustomAxiosRequestConfig) => {
        // Check if we should skip adding the token
        if (!config.skipAuth) {
          const token =
            typeof window !== "undefined"
              ? localStorage.getItem("accessToken")
              : null;
          if (token) {
            config.headers.set("Authorization", `Bearer ${token}`);
          }
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    // Response Interceptor
    this.axiosInstance.interceptors.response.use(
      (response) => response.data,
      async (error: AxiosError) => {
        const originalRequest =
          error.config as InternalCustomAxiosRequestConfig;

        // If error is 401 and we haven't retried yet
        if (
          error.response?.status === 401 &&
          !originalRequest._retry &&
          !originalRequest.skipAuth
        ) {
          originalRequest._retry = true;

          try {
            // Call refresh endpoint
            // We use a clean axios instance or the same one?
            // Better to use a clean one or carefully configured call to avoid loop
            const refreshResponse = await axios.post<{
              success: boolean;
              token: string;
            }>(
              `${this.baseURL}/api/auth/refresh`,
              {},
              { withCredentials: true },
            );

            if (refreshResponse.data.success && refreshResponse.data.token) {
              const newToken = refreshResponse.data.token;

              if (typeof window !== "undefined") {
                localStorage.setItem("accessToken", newToken);
              }

              // Update header and retry
              originalRequest.headers.set(
                "Authorization",
                `Bearer ${newToken}`,
              );
              return this.axiosInstance(originalRequest);
            }
          } catch (refreshError) {
            // Refresh failed
            if (typeof window !== "undefined") {
              localStorage.removeItem("accessToken");
              localStorage.removeItem("refreshToken");
              // Optional: Redirect to login
              // window.location.href = '/login';
            }
          }
        }

        // Return error with message
        // Existing app expects Error object with message
        const message =
          (error.response?.data as any)?.message ||
          error.message ||
          "An error occurred";
        return Promise.reject(new Error(message));
      },
    );
  }

  // Wrapper methods to match existing interface

  async get<T>(
    endpoint: string,
    options: CustomAxiosRequestConfig = {},
  ): Promise<T> {
    return this.axiosInstance.get<T, T>(endpoint, options);
  }

  async post<T>(
    endpoint: string,
    body?: unknown,
    options: CustomAxiosRequestConfig = {},
  ): Promise<T> {
    return this.axiosInstance.post<T, T>(endpoint, body, options);
  }

  async put<T>(
    endpoint: string,
    body?: unknown,
    options: CustomAxiosRequestConfig = {},
  ): Promise<T> {
    return this.axiosInstance.put<T, T>(endpoint, body, options);
  }

  async delete<T>(
    endpoint: string,
    options: CustomAxiosRequestConfig = {},
  ): Promise<T> {
    return this.axiosInstance.delete<T, T>(endpoint, options);
  }
}

export const api = new ApiClient(API_BASE_URL);
