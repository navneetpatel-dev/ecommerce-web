import type { VariantWriteBody } from "../../api/listing/products.api";
import type { ProductDetail } from "@/shared/api/types";
import type { applyApiErrorsToManualForm } from "@/shared/utils/api-errors/applyApiFormErrors";
import type { ProductListingFormField } from "../../schemas/listing-form/products.schema";
import type {
  VariantDraft,
  VariantDraftErrors,
} from "../../utils/product-editor/variantDrafts";

export interface ProductEditorStateOptions {
  mode: "create" | "edit" | null;
  editId: string | null;
  close: () => void;
  /** Called after a successful save (refresh the list). */
  onSaved: () => void;
  /** Admin: the product is listed for a vendor chosen in the form. */
  requireVendor?: boolean;
}

export interface ProductSaveParams extends ProductEditorStateOptions {
  creationKey: string;
  vendorId: string;
  variantRows: VariantDraft[];
  imageUrls: string[];
  product: ProductDetail | null;
  reasonRequired: boolean;
  takeReason: () => string | null;
  review: {
    applies: boolean;
    optedIn?: boolean;
    ask: (proceed: () => unknown) => void;
  };
  clearMessages: () => void;
  resetFormState: () => void;
  setVariantErrors: (errors: Record<string, VariantDraftErrors>) => void;
  setSubmitError: (message: string | null) => void;
  setApiFieldErrors: Parameters<
    typeof applyApiErrorsToManualForm<ProductListingFormField>
  >[1];
}

export interface ProductSaveOptions {
  editing: boolean;
  variants: VariantWriteBody[];
  variantImages: string[][];
  variantKeys: string[];
  reason?: string;
  goesToReview: boolean;
}
