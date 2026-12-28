import { apiClient } from "@/lib/api";
import { BaseApiService } from "@/services/common/base-api.service";
import {
  Group,
  GroupPost,
  CreateGroupInput,
  GroupInfoInput,
  GroupPerson,
  GroupPhotos,
  ListedGroup,
} from "@/types/groups.types";
import { PaginationParams } from "@/types/pagination.types";

class GroupsService extends BaseApiService<Group> {
  protected endpoint = "/groups";

  // ჯგუფების ძებნა/ლისტინგი
  getGroups(page = 1, limit = 20, search?: string) {
    return apiClient.get(this.endpoint, {
      page,
      limit,
      ...(search && { search }),
    });
  }

  getGroupsOf(memberId: string) {
    return apiClient.get<ListedGroup[]>(this.endpoint, { memberId });
  }

  // კონკრეტული ჯგუფი Slug-ით
  getGroupBySlug(slug: string) {
    return apiClient.get(`${this.endpoint}/slug/${slug}`);
  }

  // ჯგუფის შექმნა
  createGroup(data: CreateGroupInput) {
    return apiClient.post(this.endpoint, data);
  }

  updateInfo(groupId: string, info: GroupInfoInput) {
    return apiClient.patch<GroupInfoInput>(`${this.endpoint}/${groupId}`, info);
  }

  getMembers(groupId: string, limit: number) {
    return apiClient.get<{ user: GroupPerson }[]>(
      `${this.endpoint}/${groupId}/members`,
      { limit },
    );
  }

  // წევრობის მართვა
  joinGroup(groupId: string) {
    return apiClient.post(`${this.endpoint}/${groupId}/join`, {});
  }

  leaveGroup(groupId: string) {
    return apiClient.post(`${this.endpoint}/${groupId}/leave`, {});
  }

  // პოსტები ჯგუფის შიგნით
  getGroupPosts(groupId: string, params: PaginationParams) {
    return apiClient.get(`${this.endpoint}/${groupId}/posts`, params);
  }

  createGroupPost(
    groupId: string,
    data: { content: string; mediaIds?: string[] },
  ) {
    return apiClient.post(`${this.endpoint}/${groupId}/posts`, data);
  }

  deleteGroupPost(groupId: string, postId: string) {
    return apiClient.delete(`/groups/${groupId}/posts/${postId}`);
  }

  pinGroupPost(groupId: string, postId: string) {
    return apiClient.post(`/groups/${groupId}/posts/${postId}/pin`);
  }

  setMedia(groupId: string, type: "avatar" | "cover", mediaId: string) {
    return apiClient.put<GroupPhotos>(`${this.endpoint}/${groupId}/${type}`, {
      mediaId,
    });
  }

  deleteMedia(groupId: string, type: "avatar" | "cover") {
    return apiClient.delete<GroupPhotos>(`${this.endpoint}/${groupId}/${type}`);
  }

  joinToGroup(groupId: string) {
    return apiClient.post(`${groupId}/join`);
  }

  leaveToGroup(groupId: string) {
    return apiClient.post(`${groupId}/leave`);
  }
}

export const groupsService = new GroupsService();
