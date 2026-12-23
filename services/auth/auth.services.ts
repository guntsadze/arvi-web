import { API_URL } from "@/lib/api-url";
import { apiClient } from "@/lib/api";
import { clearUser } from "@/store/slices/userSlice";
import { store } from "@/store/store";
import { User } from "@/types/user";

export interface RequestOtpResponse {
  message: string;
}

export interface VerifyOtpResponse {
  message: string;
  isNewUser: boolean;
  wasRestored: boolean;
}

class AuthService {
  async logout(): Promise<void> {
    await apiClient.post("/auth/logout");
    store.dispatch(clearUser());
    window.location.href = "/login";
  }

  async refreshToken(): Promise<void> {
    await apiClient.post("/auth/refresh");
  }

  /** Rejects for a guest, who stays on the page. */
  async getMe(): Promise<User> {
    const response = await apiClient.get<{ user: User }>(
      "/auth/me",
      undefined,
      { guestAllowed: true },
    );
    return response.user;
  }

  redirectToGoogle(): void {
    window.location.href = `${API_URL}/auth/google`;
  }

  async requestOtp(phone: string): Promise<RequestOtpResponse> {
    return apiClient.post<RequestOtpResponse>("/auth/phone/request-otp", {
      phone,
    });
  }

  async verifyOtp(phone: string, code: string): Promise<VerifyOtpResponse> {
    return apiClient.post<VerifyOtpResponse>("/auth/phone/verify-otp", {
      phone,
      code,
    });
  }

  /** `code` is the one requestOtp sent to the new number. */
  async changePhone(phone: string, code: string): Promise<{ phone: string }> {
    return apiClient.patch<{ phone: string }>("/auth/me/phone", {
      phone,
      code,
    });
  }
}

export const authService = new AuthService();
