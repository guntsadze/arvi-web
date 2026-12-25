import { API_URL } from "@/lib/api-url";
import { requireLogin } from "@/lib/requireLogin";
import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

const REFRESH_URL = "/auth/refresh";

declare module "axios" {
  interface AxiosRequestConfig {
    /** A guest may get a 401 here without being sent to the login page. */
    guestAllowed?: boolean;
  }
}

export class ApiClient {
  private client: AxiosInstance;
  private refreshing: Promise<unknown> | null = null;

  constructor(baseUrl: string) {
    this.client = axios.create({
      baseURL: baseUrl,
      withCredentials: true, // ✅ HttpOnly Cookie ავტომატურად იგზავნება
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.setupInterceptors();
  }

  /** Requests that expire together share one refresh. */
  private refreshSession() {
    this.refreshing ??= this.client.post(REFRESH_URL).finally(() => {
      this.refreshing = null;
    });
    return this.refreshing;
  }

  private setupInterceptors() {
    this.client.interceptors.response.use(
      (response) => response.data,
      async (error) => {
        const originalRequest = error.config;

        const sessionExpired =
          error.response?.status === 401 &&
          originalRequest.url !== REFRESH_URL &&
          !originalRequest._retry;

        if (sessionExpired) {
          originalRequest._retry = true;
          try {
            await this.refreshSession();
          } catch (refreshError: any) {
            if (refreshError.status === 401 && !originalRequest.guestAllowed) {
              requireLogin();
            }
            return Promise.reject(refreshError);
          }
          return this.client(originalRequest);
        }

        // შეცდომის ფორმატირება (როგორც გქონდა)
        const status = error.response?.status;
        const data = error.response?.data;
        const message = data?.message || error.message;

        const formattedError = new Error(`${status}: ${message}`) as any;
        formattedError.data = data;
        formattedError.status = status;
        formattedError.config = originalRequest;
        return Promise.reject(formattedError);
      },
    );
  }

  get<T = any>(
    path: string,
    query?: Record<string, string | number | boolean>,
    options?: Pick<AxiosRequestConfig, "headers" | "guestAllowed">,
  ): Promise<T> {
    return this.client.get(path, { params: query, ...options });
  }

  post<T = any>(
    path: string,
    body?: any,
    options?: { headers?: AxiosRequestConfig["headers"] },
  ): Promise<T> {
    return this.client.post(path, body, {
      headers: options?.headers,
    });
  }

  put<T = any>(
    path: string,
    body?: any,
    options?: { headers?: AxiosRequestConfig["headers"] },
  ): Promise<T> {
    return this.client.put(path, body, {
      headers: options?.headers,
    });
  }

  delete<T = any>(
    path: string,
    body?: any,
    options?: { headers?: AxiosRequestConfig["headers"] },
  ): Promise<T> {
    return this.client.delete(path, {
      data: body,
      headers: options?.headers,
    });
  }

  patch<T = any>(
    path: string,
    body?: any,
    options?: { headers?: AxiosRequestConfig["headers"] },
  ): Promise<T> {
    return this.client.patch(path, body, {
      headers: options?.headers,
    });
  }

  /**
   * multipart/form-data POST (file uploads). The instance sets a default
   * `Content-Type: application/json` header — that has to be cleared, not
   * just omitted, or axios keeps it instead of letting the browser set the
   * multipart boundary itself, and the server can't parse the body.
   */
  postForm<T = any>(
    path: string,
    formData: FormData,
    onUploadProgress?: (percent: number) => void,
  ): Promise<T> {
    return this.client.post(path, formData, {
      headers: { "Content-Type": undefined },
      onUploadProgress: onUploadProgress
        ? (e) => onUploadProgress(e.total ? Math.round((e.loaded / e.total) * 100) : 0)
        : undefined,
    });
  }
}

export const apiClient = new ApiClient(API_URL);
