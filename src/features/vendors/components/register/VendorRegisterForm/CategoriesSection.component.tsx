import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { VendorCategoryPicker } from "../../category-picker/VendorCategoryPicker.component";
import type { VendorDocumentType } from "@/shared/constants/statuses";
import { vendorDocumentTypeLabel } from "@/shared/utils/formatting/vendorDocumentTypeLabel";
import { vendorRegisterFormStyles as styles } from "../../../styles/register/vendorRegisterForm.styles";

interface Props {
  categoryIds: string[];
  hasEntityType: boolean;
  onToggleCategory: (id: string, checked: boolean) => void;
  requiredDocs: VendorDocumentType[];
  errorMessage?: string;
  loading: boolean;
  previewError: unknown;
  retryPreview: () => void;
}

function Documents({ items }: { items: VendorDocumentType[] }) {
  return items.map((type) => (
    <li
      key={type}
      className="inline-flex items-center rounded-full border border-brand/25 bg-brand-subtle px-3 py-1 text-caption font-medium text-brand"
    >
      {vendorDocumentTypeLabel(type)}
    </li>
  ));
}

export function VendorRegisterCategoriesSection({
  categoryIds,
  hasEntityType,
  onToggleCategory,
  requiredDocs,
  errorMessage,
  loading,
  previewError,
  retryPreview,
}: Props) {
  return (
    <FormSection
      variant="plain"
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
        onRetry={retryDocumentPreviewFallback(retryPreview)}
      />
      {categoryIds.length > 0 ? (
        <div className={styles.requiredDocsCard} role="status">
          <p className={styles.requiredDocsTitle}>
            {loading ? "Checking document requirements…" : "Required documents"}
          </p>
          {!hasEntityType ? (
            <p className="text-body-sm text-ink-muted">
              Select a business entity type above to preview required KYC
              documents.
            </p>
          ) : !loading && !previewError && requiredDocs.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              <Documents items={requiredDocs} />
            </ul>
          ) : !loading && !previewError ? (
            <p className="text-body-sm text-ink-muted">
              No extra category-specific documents required.
            </p>
          ) : null}
        </div>
      ) : null}
    </FormSection>
  );
}

function retryDocumentPreviewFallback(retry: () => void) {
  return retry;
}
