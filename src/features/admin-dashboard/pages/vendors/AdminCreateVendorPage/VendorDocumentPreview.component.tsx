import type { VendorDocumentType } from "@/shared/constants/statuses";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { VendorCreationDocumentList } from "./VendorCreationOptions.component";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";
interface Props {
  documents: VendorDocumentType[];
  loading: boolean;
  error: unknown;
  onRetry: () => void;
}
export function VendorDocumentPreview({
  documents,
  loading,
  error,
  onRetry,
}: Props) {
  return (
    <section
      className={styles.kycPreviewBox}
      aria-label="Required document preview"
      aria-busy={loading}
    >
      <div className={styles.kycPreviewTitle}>
        Documents to collect after creation
      </div>
      {loading ? (
        <p role="status">Updating document requirements…</p>
      ) : (
        <QueryErrorAlert
          error={error}
          fallback="Unable to load document requirements."
          onRetry={onRetry}
        />
      )}
      {!loading && !error ? (
        <div className={styles.kycPreviewList}>
          <VendorCreationDocumentList documents={documents} />
        </div>
      ) : null}
    </section>
  );
}
