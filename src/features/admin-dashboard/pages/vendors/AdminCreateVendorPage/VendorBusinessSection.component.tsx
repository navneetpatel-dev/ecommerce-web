"use client";

import { VendorDocumentPreview } from "./VendorDocumentPreview.component";
import { VendorCreationEntitySelect } from "./VendorCreationSelects.component";
import { Store } from "lucide-react";
import { AdminCreationSection } from "../../../components/shared/AdminCreationSection.component";
import type { UseFormReturn } from "react-hook-form";
import { VendorCategoryPicker } from "@/features/vendors";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { type VendorDocumentType } from "@/shared/constants/statuses";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";

interface VendorBusinessSectionProps {
  form: UseFormReturn<AdminCreateVendorFormValues>;
  selectedCategoryIds: string[];
  requiredDocs: VendorDocumentType[];
  documentPreviewLoading: boolean;
  documentPreviewError: unknown;
  retryDocumentPreview: () => void;
  toggleCategory: (categoryId: string, checked: boolean) => void;
}

export function VendorBusinessSection({
  form,
  selectedCategoryIds,
  requiredDocs,
  documentPreviewLoading,
  documentPreviewError,
  retryDocumentPreview,
  toggleCategory,
}: VendorBusinessSectionProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <AdminCreationSection
      title="Business & categories"
      hint="The business identity and the categories it will sell in."
      icon={Store}
    >
      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="Business Name"
          error={errors.businessName?.message}
          required
        >
          <Input
            maxLength={255}
            placeholder="e.g. Craft & Loom Studio"
            {...register("businessName")}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label="Entity Type"
          htmlFor="vendor-entity-type"
          error={errors.entityType?.message}
          required
        >
          <VendorCreationEntitySelect form={form} />
        </FormFieldFrame>
      </div>

      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="GSTIN (optional)"
          error={errors.gstNumber?.message}
        >
          <Input
            maxLength={15}
            placeholder="22AAAAA0000A1Z5"
            {...register("gstNumber")}
          />
        </FormFieldFrame>
        <FormFieldFrame label="State (optional)" error={errors.state?.message}>
          <Input
            maxLength={100}
            placeholder="e.g. Maharashtra"
            {...register("state")}
          />
        </FormFieldFrame>
      </div>

      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="Address Line 1 (optional)"
          error={errors.addressLine1?.message}
        >
          <Input
            maxLength={255}
            placeholder="Street / Building"
            {...register("addressLine1")}
          />
        </FormFieldFrame>
        <div className={styles.gridTwo}>
          <FormFieldFrame label="City (optional)" error={errors.city?.message}>
            <Input maxLength={100} placeholder="Mumbai" {...register("city")} />
          </FormFieldFrame>
          <FormFieldFrame
            label="Pincode (optional)"
            error={errors.pincode?.message}
          >
            <Input
              maxLength={6}
              inputMode="numeric"
              placeholder="400001"
              {...register("pincode")}
            />
          </FormFieldFrame>
        </div>
      </div>

      <FormFieldFrame
        label="Description (optional)"
        error={errors.description?.message}
      >
        <Textarea
          rows={2}
          maxLength={2000}
          placeholder="Short description of the store..."
          {...register("description")}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label="Selling Categories"
        error={errors.categoryIds?.message}
        required
      >
        <VendorCategoryPicker
          selectedIds={selectedCategoryIds}
          onChange={toggleCategory}
        />
      </FormFieldFrame>

      {selectedCategoryIds.length > 0 ? (
        <VendorDocumentPreview
          documents={requiredDocs}
          loading={documentPreviewLoading}
          error={documentPreviewError}
          onRetry={retryDocumentPreview}
        />
      ) : null}
    </AdminCreationSection>
  );
}
