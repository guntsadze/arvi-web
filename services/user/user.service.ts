import { apiClient } from "@/lib/api";
import { BaseApiService } from "@/services/common/base-api.service";
import { PaginationParams } from "@/types/pagination.types";
import type { PeoplePage } from "@/types/people.types";
import type { ListedPerson } from "@/types/person.types";
import { User } from "@/types/user";

class UsersService extends BaseApiService<User> {
  protected endpoint = "/users";

  getFollowers(userId: string, params?: PaginationParams) {
    return apiClient.get<{ data: ListedPerson[] }>(
      `${this.endpoint}/${userId}/followers`,
      params,
    );
  }

  getFollowing(userId: string, params?: PaginationParams) {
    return apiClient.get<{ data: ListedPerson[] }>(
      `${this.endpoint}/${userId}/following`,
      params,
    );
  }

  /** Everyone, those with the most followers first. */
  getPeople(params: PaginationParams) {
    return apiClient.get<PeoplePage>(`${this.endpoint}/people`, params);
  }

  findAll(params: PaginationParams) {
    return apiClient.get(this.endpoint, params);
  }

  // GET /Users/profile — always the authenticated caller's own data (the
  // backend derives the user from the JWT, not a URL param) and, unlike
  // every other user-fetching endpoint, includes `completeness` for the
  // profile-completeness widget. Path is hardcoded (not this.endpoint)
  // to match the backend's actual `/Users/profile` route, mirroring
  // usersServerService.getByUsername's `/Users/by-username/...`.
  getMyProfile(): Promise<User> {
    return apiClient.get<User>("/Users/profile");
  }

  // Always targets the authenticated caller's own avatar/cover — the
  // backend derives the user from the auth token, not a URL param, so
  // this can only ever affect your own account. `_userId` is kept in the
  // signature for call-site compatibility with the shared upload widgets.
  async setMedia(_userId: string, type: "avatar" | "cover", mediaId: string) {
    return apiClient.patch(`${this.endpoint}/me/${type}`, { mediaId });
  }

  /** Needs the account's own email, or its phone when it has no email. */
  deleteMyAccount(
    confirm: { confirmEmail: string } | { confirmPhone: string },
  ) {
    return apiClient.delete(`${this.endpoint}/me`, confirm);
  }

  async deleteUserMedia(_userId: string, type: "avatar" | "cover") {
    return apiClient.delete(`${this.endpoint}/me/${type}`);
  }
}

export const usersService = new UsersService();
