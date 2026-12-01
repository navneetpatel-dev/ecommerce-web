import { apiClient } from "@/shared/api/client/client";
import {
  unwrapPaginatedList,
  withQuery,
  type PaginatedList,
  type PaginationQuery,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import type { PromoBanner } from "@/shared/api/types";
import type {
  PromoBannerLinkType,
  PromoBannerStatus,
} from "@/shared/constants/statuses";

export type PromoBannerListParams = PaginationQuery & {
  search?: string;
  status?: string;
  linkType?: string;
  hasImage?: string;
  startFrom?: string;
  endTo?: string;
};

export type CreatePromoBannerBody = {
  title: string;
  imageUrl: string;
  linkType: PromoBannerLinkType;
  linkTargetId?: string | null;
  linkUrl?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  status?: PromoBannerStatus;
  priority?: number;
};

export type UpdatePromoBannerBody = Partial<CreatePromoBannerBody>;

export const homepageAdminApi = {
  listBanners: async (
    params: PromoBannerListParams = {},
  ): Promise<PaginatedList<PromoBanner>> => {
    const res = await apiClient.getWithResponse<PromoBanner[]>(
      withQuery(API.homepage.adminBanners, params),
    );
    return unwrapPaginatedList(res);
  },
  createBanner: (body: CreatePromoBannerBody) =>
    apiClient.post<PromoBanner>(API.homepage.adminBanners, body),
  updateBanner: (id: string, body: UpdatePromoBannerBody) =>
    apiClient.patch<PromoBanner>(API.homepage.adminBanner(id), body),
  deleteBanner: (id: string) =>
    apiClient.delete<void>(API.homepage.adminBanner(id)),
};
