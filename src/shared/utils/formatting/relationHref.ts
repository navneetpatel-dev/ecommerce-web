import { PATHS } from "@/shared/constants/paths/paths";
import { UUID_REGEX } from "./recordDetailConstants";

/** Maps a related record kind + ID to an admin/module URL for new-tab navigation. */
export function relationHref(
  kind: string,
  id: string,
  record?: Record<string, unknown> | null,
  name?: string,
): string | undefined {
  const label = name && !UUID_REGEX.test(name) ? name : id;
  switch (kind) {
    case "vendor":
      return PATHS.admin.vendorDetail(id);
    case "user":
      return PATHS.admin.userDetail(id);
    case "category":
      return `${PATHS.admin.categories}?search=${encodeURIComponent(label)}`;
    case "product":
      return `${PATHS.admin.products}?tab=all&search=${encodeURIComponent(label)}`;
    case "order": {
      const ref =
        typeof record?.orderReference === "string"
          ? record.orderReference
          : label;
      return `${PATHS.admin.orders}?search=${encodeURIComponent(ref)}`;
    }
    case "coupon": {
      const code = typeof record?.code === "string" ? record.code : label;
      return `${PATHS.admin.coupons}?search=${encodeURIComponent(code)}`;
    }
    case "return": {
      const ref =
        typeof record?.returnReference === "string"
          ? record.returnReference
          : label;
      return `${PATHS.admin.returns}?search=${encodeURIComponent(ref)}`;
    }
    case "zone":
      return `${PATHS.admin.shipping}?tab=zones`;
    case "taxRule":
      return PATHS.admin.tax;
    default:
      return undefined;
  }
}
