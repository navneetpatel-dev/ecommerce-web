import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { VendorCategoryPicker } from "../../category-picker/VendorCategoryPicker.component";
import type { VendorDocumentType } from "@/shared/constants/statuses";
import { vendorDocumentTypeLabel } from "@/shared/utils/formatting/vendorDocumentTypeLabel";
import { vendorRegisterFormStyles as styles } from "../../../styles/register/vendorRegisterForm.styles";
interface Props {
  categoryIds: string[];
  onToggleCategory: (id: string, checked: boolean) => void;
  requiredDocs: VendorDocumentType[];
  errorMessage?: string;
  loading: boolean;
  previewError: unknown;
  retryPreview: () => void;
}
function Documents({ items }: { items: VendorDocumentType[] }) {
  return items.map((type) => (
    <li key={type}>{vendorDocumentTypeLabel(type)}</li>
  ));
}
export function VendorRegisterCategoriesSection({
  categoryIds,
  onToggleCategory,
  requiredDocs,
  errorMessage,
  loading,
  previewError,
  retryPreview,
}: Props) {
  return (
    <FormSection
      title="Selling categories"
      hint="Choose categories at any level of the hierarchy."
      columns={1}
    >
      <FormFieldFrame label="Categories" required error={errorMessage}>
        <VendorCategoryPicker
          selectedIds={categoryIds}
          onChange={onToggleCategory}
        />
      </FormFieldFrame>
      <QueryErrorAlert
        fallback="Could not load document requirements"
        error={previewError}
        onRetry={retryPreview}
      />
      <div className={styles.requiredDocsCard} role="status">
        <p className={styles.requiredDocsTitle}>
          {loading ? "Checking document requirements…" : "Required documents"}
        </p>
        <ul className={styles.requiredDocsList}>
          <Documents items={requiredDocs} />
        </ul>
      </div>
    </FormSection>
  );
}
