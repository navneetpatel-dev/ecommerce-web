import { SelectItem } from "@/shared/components/ui/select";
import type { CurrentUser } from "@/shared/api/types";
import {
  VENDOR_ENTITY_TYPE_VALUES,
  type VendorDocumentType,
} from "@/shared/constants/statuses";
import { vendorEntityTypeLabel } from "@/shared/utils/formatting/vendorEntityTypeLabel";
import { vendorDocumentTypeLabel } from "@/shared/utils/formatting/vendorDocumentTypeLabel";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";

export function VendorCreationEntityOptions() {
  return VENDOR_ENTITY_TYPE_VALUES.map((value) => (
    <SelectItem key={value} value={value} className={styles.selectItem}>
      {vendorEntityTypeLabel(value)}
    </SelectItem>
  ));
}
export function VendorCreationCustomerOptions({
  customers,
}: {
  customers: CurrentUser[];
}) {
  return customers.map((customer) => (
    <SelectItem
      key={customer.id}
      value={customer.id}
      className={styles.selectItem}
    >
      {customer.name} ({customer.email})
    </SelectItem>
  ));
}
export function VendorCreationDocumentList({
  documents,
}: {
  documents: VendorDocumentType[];
}) {
  return documents.map((document) => (
    <span key={document} className={styles.kycBadge}>
      {vendorDocumentTypeLabel(document)}
    </span>
  ));
}
