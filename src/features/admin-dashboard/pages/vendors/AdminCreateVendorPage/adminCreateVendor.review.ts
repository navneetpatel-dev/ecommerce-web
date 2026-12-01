import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
export const VENDOR_CREATION_FIELD_LABELS = {
  ownerName: "Owner name",
  ownerEmail: "Owner email",
  ownerPhone: "Owner phone",
  ownerPassword: "Owner password",
  existingUserId: "Customer account",
  businessName: "Business name",
  categoryIds: "Selling categories",
  entityType: "Entity type",
  bankName: "Bank name",
  accountHolderName: "Account holder",
  accountNumber: "Account number",
  ifscCode: "IFSC code",
  commissionRate: "Commission rate",
};
export function describeVendorCreation(
  values: AdminCreateVendorFormValues,
): string {
  const owner =
    values.ownerMode === "EXISTING_USER"
      ? "The selected customer will become the store owner."
      : `The store owner will be ${values.ownerName?.trim()} (${values.ownerEmail?.trim()}).`;
  return `Create “${values.businessName.trim()}”? ${owner} The store will remain pending until KYC verification and approval are complete.`;
}
