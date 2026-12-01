"use client";

import { VendorRegisterBankSection } from "./BankSection.component";
import { useVendorRegisterForm } from "../../../hooks/register/useVendorRegisterForm.hook";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/shared/components/ui/button";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { FormActions, FormStack } from "@/shared/components/forms";
import { FormError } from "@/shared/components/forms/FormError.component";
import {
  Card,
  CardHeader,
  CardDescription,
  CardContent,
} from "@/shared/components/ui/card";
import { LABELS } from "@/shared/constants/labels";
import type { VendorRegisterInput } from "../../../schemas/register/vendor.schema";
import { VendorRegisterBasicsSection } from "./BasicsSection.component";
import { VendorRegisterCategoriesSection } from "./CategoriesSection.component";
import { VendorRegisterIdentitySection } from "./IdentitySection.component";
import { vendorRegisterFormStyles as styles } from "../../../styles/register/vendorRegisterForm.styles";

interface VendorRegisterFormProps {
  form: UseFormReturn<VendorRegisterInput>;
  onSubmit: (data: VendorRegisterInput) => void;
  error: string | null;
  isPending: boolean;
}

export function VendorRegisterForm({
  form,
  onSubmit,
  error,
  isPending,
}: VendorRegisterFormProps) {
  const {
    register,
    handleSubmit,
    control,
    errors,
    categoryIds,
    toggleCategory,
    showNameWarning,
    canSubmit,
    disableHint,
    requiredDocs,
    documentPreviewError,
    documentPreviewLoading,
    retryDocumentPreview,
  } = useVendorRegisterForm(form);

  return (
    <div className={styles.container}>
      <Card>
        <CardHeader>
          {/* The page's own title (B-62): CardTitle renders an h3. */}
          <h1 className={styles.cardTitle}>{LABELS.registerAsVendor}</h1>
          <CardDescription>{LABELS.registerAsVendorHint}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FormStack>
              <VendorRegisterBasicsSection
                register={register}
                control={control}
                errors={errors}
              />

              <VendorRegisterCategoriesSection
                categoryIds={categoryIds}
                onToggleCategory={toggleCategory}
                requiredDocs={requiredDocs}
                loading={documentPreviewLoading}
                previewError={documentPreviewError}
                retryPreview={retryDocumentPreview}
                errorMessage={
                  errors.categoryIds ? LABELS.vendorCategories : undefined
                }
              />

              <VendorRegisterIdentitySection
                register={register}
                showNameWarning={showNameWarning}
              />

              <VendorRegisterBankSection form={form} />

              <FormError error={error} fallback={LABELS.registrationFailed} />

              <FormActions>
                <DisabledActionHint
                  disabled={!canSubmit}
                  message={disableHint}
                  className={styles.submitHint}
                >
                  <Button
                    type="submit"
                    fullWidth="mobile"
                    loading={isPending}
                    disabled={!canSubmit || isPending}
                  >
                    {LABELS.registerAsVendor}
                  </Button>
                </DisabledActionHint>
              </FormActions>
            </FormStack>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
