import { apiClient } from "@/lib/api";

/** The writes every resource shares. Reads differ, so each service has its own. */
export abstract class BaseApiService<T, Input = Partial<T>> {
  protected abstract endpoint: string;

  create(data: Input): Promise<T> {
    return apiClient.post<T>(this.endpoint, data);
  }

  update(id: string, data: Input): Promise<T> {
    return apiClient.put<T>(`${this.endpoint}/${id}`, data);
  }

  remove(id: string): Promise<T> {
    return apiClient.delete<T>(`${this.endpoint}/${id}`);
  }
}
