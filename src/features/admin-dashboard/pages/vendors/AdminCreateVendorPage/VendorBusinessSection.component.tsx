"use client";

import type { UseFormReturn } from "react-hook-form";
import type { Category } from "@/shared/api/types";
import { FormFieldFrame } from "@/shared/components/forms";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import {
  VENDOR_ENTITY_TYPE_VALUES,
  type VendorDocumentType,
} from "@/shared/constants/statuses";
import { vendorEntityTypeLabel } from "@/shared/utils/formatting/vendorEntityTypeLabel";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";

interface VendorBusinessSectionProps {
  form: UseFormReturn<AdminCreateVendorFormValues>;
  categories: Category[];
  selectedCategoryIds: string[];
  requiredDocs: VendorDocumentType[];
  toggleCategory: (categoryId: string, checked: boolean) => void;
}

export function VendorBusinessSection({
  form,
  categories,
  selectedCategoryIds,
  requiredDocs,
  toggleCategory,
}: VendorBusinessSectionProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>2. Business & Categories</h2>
      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="Business Name"
          error={errors.businessName?.message}
          required
        >
          <Input
            placeholder="e.g. Craft & Loom Studio"
            {...register("businessName")}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label="Entity Type"
          error={errors.entityType?.message}
          required
        >
          <select className={styles.selectInput} {...register("entityType")}>
            {VENDOR_ENTITY_TYPE_VALUES.map((value) => (
              <option key={value} value={value}>
                {vendorEntityTypeLabel(value)}
              </option>
            ))}
          </select>
        </FormFieldFrame>
      </div>

      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="GSTIN (optional)"
          error={errors.gstNumber?.message}
        >
          <Input placeholder="22AAAAA0000A1Z5" {...register("gstNumber")} />
        </FormFieldFrame>
        <FormFieldFrame label="State (optional)" error={errors.state?.message}>
          <Input placeholder="e.g. Maharashtra" {...register("state")} />
        </FormFieldFrame>
      </div>

      <div className={styles.gridTwo}>
        <FormFieldFrame label="Address Line 1 (optional)">
          <Input
            placeholder="Street / Building"
            {...register("addressLine1")}
          />
        </FormFieldFrame>
        <div className={styles.gridTwo}>
          <FormFieldFrame label="City (optional)">
            <Input placeholder="Mumbai" {...register("city")} />
          </FormFieldFrame>
          <FormFieldFrame label="Pincode (optional)">
            <Input placeholder="400001" {...register("pincode")} />
          </FormFieldFrame>
        </div>
      </div>

      <FormFieldFrame label="Description (optional)">
        <Textarea
          rows={2}
          placeholder="Short description of the store..."
          {...register("description")}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label="Selling Categories"
        error={errors.categoryIds?.message}
        required
      >
        <div className={styles.categoryGrid}>
          {categories.map((cat) => (
            <CheckboxField
              key={cat.id}
              id={`vendor-cat-${cat.id}`}
              label={cat.name}
              checked={selectedCategoryIds.includes(cat.id)}
              onCheckedChange={(checked) => toggleCategory(cat.id, checked)}
            />
          ))}
        </div>
      </FormFieldFrame>

      {requiredDocs.length > 0 ? (
        <div className={styles.kycPreviewBox}>
          <div className={styles.kycPreviewTitle}>
            Required KYC Documents for this configuration:
          </div>
          <div className={styles.kycPreviewList}>
            {requiredDocs.map((doc) => (
              <span key={doc} className={styles.kycBadge}>
                {doc}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
