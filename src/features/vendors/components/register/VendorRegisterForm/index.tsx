"use client";

import Link from "next/link";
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
import { PATHS } from "@/shared/constants/paths/paths";
import { useVendorRegisterForm } from "../../../hooks/register/useVendorRegisterForm.hook";
import type { VendorRegisterInput } from "../../../schemas/register/vendor.schema";
import { VendorRegisterAccountSection } from "./AccountSection.component";
import { VendorRegisterBankSection } from "./BankSection.component";
import { VendorRegisterBasicsSection } from "./BasicsSection.component";
import { VendorRegisterCategoriesSection } from "./CategoriesSection.component";
import { VendorRegisterIdentitySection } from "./IdentitySection.component";
import { VendorRegisterSidebar } from "./VendorRegisterSidebar.component";
import { VendorSignupSuccessCard } from "./VendorSignupSuccessCard.component";
import { vendorRegisterFormStyles as styles } from "../../../styles/register/vendorRegisterForm.styles";

interface VendorRegisterFormProps {
  form: UseFormReturn<VendorRegisterInput>;
  onSubmit: (data: VendorRegisterInput) => void;
  error: string | null;
  isPending: boolean;
  signedInCustomerEmail?: string | null;
  isSigningOut?: boolean;
  onSignOutCustomer?: () => void;
  signupSuccessEmail?: string | null;
}

export function VendorRegisterForm({
  form,
  onSubmit,
  error,
  isPending,
  signedInCustomerEmail = null,
  isSigningOut = false,
  onSignOutCustomer,
  signupSuccessEmail = null,
}: VendorRegisterFormProps) {
  const {
    register,
    handleSubmit,
    control,
    errors,
    hasEntityType,
    categoryIds,
    toggleCategory,
    showNameWarning,
    canSubmit,
    disableHint,
    checklist,
    requiredDocs,
    documentPreviewError,
    documentPreviewLoading,
    retryDocumentPreview,
  } = useVendorRegisterForm(form, true);

  return (
    <div className={styles.pageWrapper}>
      <div aria-hidden="true" className={styles.pageGlow} />
      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          <VendorRegisterSidebar checklist={checklist} isGuest />

          <div className={styles.formColumn}>
            {signupSuccessEmail ? (
              <VendorSignupSuccessCard email={signupSuccessEmail} />
            ) : signedInCustomerEmail ? (
              <Card className={styles.mainCard}>
                <CardHeader className={styles.cardHeader}>
                  <h1 className={styles.cardTitle}>
                    {LABELS.registerAsVendor}
                  </h1>
                  <CardDescription>
                    Sign out of your customer account to register a seller
                    account.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className={styles.authNoticeCard}>
                    <div className={styles.authNoticeText}>
                      <p className={styles.authNoticeTitle}>
                        Signed in as Customer ({signedInCustomerEmail})
                      </p>
                      <p className={styles.authNoticeBody}>
                        Customer and Seller accounts use separate email
                        addresses. Sign out to create a seller account with a
                        different email.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      type="button"
                      loading={isSigningOut}
                      onClick={onSignOutCustomer}
                    >
                      Sign out &amp; continue
                    </Button>
                    <Button asChild variant="outline">
                      <Link href={PATHS.home}>Return to Marketplace</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className={styles.mainCard}>
                <CardHeader className={styles.cardHeader}>
                  {/* The page's own title (B-62): CardTitle renders an h3. */}
                  <h1 className={styles.cardTitle}>
                    {LABELS.registerAsVendor}
                  </h1>
                  <CardDescription>
                    {LABELS.registerAsVendorHint}
                  </CardDescription>
                </CardHeader>
                <CardContent className={styles.cardContent}>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <FormStack>
                      <VendorRegisterAccountSection form={form} />

                      <VendorRegisterBasicsSection
                        register={register}
                        control={control}
                        errors={errors}
                      />

                      <VendorRegisterCategoriesSection
                        categoryIds={categoryIds}
                        hasEntityType={hasEntityType}
                        onToggleCategory={toggleCategory}
                        requiredDocs={requiredDocs}
                        loading={documentPreviewLoading}
                        previewError={documentPreviewError}
                        retryPreview={retryDocumentPreview}
                        errorMessage={errors.categoryIds?.message}
                      />

                      <VendorRegisterIdentitySection
                        register={register}
                        showNameWarning={showNameWarning}
                      />

                      <VendorRegisterBankSection form={form} />

                      <FormError
                        error={error}
                        fallback={LABELS.registrationFailed}
                      />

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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
