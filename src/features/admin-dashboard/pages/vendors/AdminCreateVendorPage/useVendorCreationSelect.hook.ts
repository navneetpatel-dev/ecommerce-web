import { useController, type UseFormReturn } from "react-hook-form";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";

export function useVendorCreationSelect(
  form: UseFormReturn<AdminCreateVendorFormValues>,
  name: "entityType" | "existingUserId",
) {
  return useController({ control: form.control, name }).field;
}
