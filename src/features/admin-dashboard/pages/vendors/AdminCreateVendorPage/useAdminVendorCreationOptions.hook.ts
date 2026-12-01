import { useAdminVendorDocumentPreview } from "./useAdminVendorDocumentPreview.hook";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
export function useAdminVendorCreationOptions(
  entityType: AdminCreateVendorFormValues["entityType"],
  selectedCategoryIds: string[],
) {
  return useAdminVendorDocumentPreview(entityType, selectedCategoryIds);
}
