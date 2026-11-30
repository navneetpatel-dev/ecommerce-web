import { apiClient } from "./client/client";
import { API } from "@/shared/constants/apiRoutes";
import {
  indexCategoryRelations,
  relatedItem,
  type RelatedItem,
} from "../utils/formatting/recordRelations";

const routes: Record<string, (id: string) => string> = {
  product: API.products.detail,
  vendor: API.vendors.detail,
  user: API.users.detail,
  order: API.orders.detail,
  return: API.returns.detail,
  coupon: API.coupons.detail,
  category: API.categories.detail,
  zone: API.shipping.zone,
  taxRule: API.tax.rule,
};

export function canResolveRecordRelation(kind: string): boolean {
  return kind === "role" || Boolean(routes[kind]);
}

/** Follow ancestors separately: public category trees may be shallower than a saved choice. */
async function categoryAncestorPath(
  record: Record<string, unknown>,
  route: (id: string) => string,
): Promise<string> {
  const names: string[] = [];
  const seen = new Set([record.id]);
  let parent = record.parent as Record<string, unknown> | null;
  while (parent && typeof parent.id === "string" && !seen.has(parent.id)) {
    seen.add(parent.id);
    if (typeof parent.name === "string") names.unshift(parent.name);
    try {
      const ancestor = await apiClient.get<Record<string, unknown>>(
        route(encodeURIComponent(parent.id)),
      );
      parent = ancestor.parent as Record<string, unknown> | null;
    } catch {
      break;
    }
  }
  return names.join(" › ");
}

export const recordRelationsApi = {
  categories: async () =>
    indexCategoryRelations(
      await apiClient.get<Record<string, unknown>[]>(API.categories.list),
    ),
  resolve: async (
    kind: string,
    id: string,
    adminCategories = false,
    vendorCoupon = false,
  ): Promise<RelatedItem | null> => {
    const route =
      kind === "category" && adminCategories
        ? API.categories.adminDetail
        : kind === "coupon" && vendorCoupon
          ? API.coupons.vendor.detail
          : routes[kind];
    if (!route && kind !== "role") return null;
    try {
      if (kind === "role") {
        const roles = await apiClient.get<Record<string, unknown>[]>(
          API.users.roles,
        );
        const role = roles.find((item) => item.id === id);
        return role ? relatedItem(role, id, "Role") : null;
      }
      const record = await apiClient.get<Record<string, unknown>>(
        route!(encodeURIComponent(id)),
      );
      const item = relatedItem(record, id, kind);
      if (kind === "category")
        item.path = await categoryAncestorPath(record, route!);
      return item;
    } catch {
      // A deleted or permission-restricted reference must not prevent opening its owner.
      return null;
    }
  },
};

export async function fetchProductDetailRecord(
  record: object,
): Promise<Record<string, unknown>> {
  const id = (record as { id: string }).id;
  return apiClient.get<Record<string, unknown>>(
    API.products.detail(encodeURIComponent(id)),
  );
}
