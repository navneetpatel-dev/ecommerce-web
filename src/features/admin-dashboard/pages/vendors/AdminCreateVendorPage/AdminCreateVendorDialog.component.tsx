"use client";

import { AdminCreationRecoveryNotice } from "../../../components/shared/AdminCreationRecoveryNotice.component";
import { Store } from "lucide-react";
import { AdminCreationDialog } from "../../../components/shared/AdminCreationDialog.component";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";
import { useAdminCreateVendorPage } from "./useAdminCreateVendorPage.hook";
import { VendorOwnerSection } from "./VendorOwnerSection.component";
import { VendorBusinessSection } from "./VendorBusinessSection.component";
import { VendorBankSection } from "./VendorBankSection.component";

export function AdminCreateVendorDialog({ onClose }: { onClose: () => void }) {
  const vm = useAdminCreateVendorPage(onClose);
  return (
    <AdminCreationDialog
      open
      icon={Store}
      eyebrow="Vendor onboarding"
      title="Create vendor"
      description="Bring a new business to the marketplace. Set up its owner, selling categories, and payout details in one place."
      submitLabel="Create Vendor Store"
      submitting={vm.submitting}
      dirty={vm.form.formState.isDirty}
      onCancel={vm.handleCancel}
      onSubmit={vm.onSubmit}
      disabledReason={vm.disabledReason}
      confirmationTitle="Create vendor?"
      confirmationDescription={vm.confirmationDescription}
      footerNote="New stores start as pending. KYC verification and approval follow after creation."
    >
      <VendorOwnerSection
        form={vm.form}
        ownerMode={vm.ownerMode}
        onboardingMode={vm.onboardingMode}
        ownerEmailVerified={vm.ownerEmailVerified}
        ownerMustChangePassword={vm.ownerMustChangePassword}
        selectNewUserMode={vm.selectNewUserMode}
        selectExistingUserMode={vm.selectExistingUserMode}
        selectInviteMode={vm.selectInviteMode}
        selectPasswordMode={vm.selectPasswordMode}
        handleOwnerEmailVerifiedChange={vm.handleOwnerEmailVerifiedChange}
        handleOwnerMustChangePasswordChange={
          vm.handleOwnerMustChangePasswordChange
        }
      />

      <VendorBusinessSection
        form={vm.form}
        selectedCategoryIds={vm.selectedCategoryIds}
        requiredDocs={vm.requiredDocs}
        documentPreviewLoading={vm.documentPreviewLoading}
        documentPreviewError={vm.documentPreviewError}
        retryDocumentPreview={vm.retryDocumentPreview}
        toggleCategory={vm.toggleCategory}
      />

      <VendorBankSection
        form={vm.form}
        nameMismatch={vm.nameMismatch}
        codEnabled={vm.codEnabled}
        handleCodEnabledChange={vm.handleCodEnabledChange}
      />

      <AdminCreationRecoveryNotice
        pending={Boolean(
          vm.operation.recovery?.pending || vm.operation.recoveryError,
        )}
        completed={Boolean(vm.operation.recovery?.receipt)}
        loading={vm.operation.recoveryLoading}
        onCheck={vm.operation.retryRecovery}
        onRecover={vm.recoverCreated}
      />
      {vm.rootError && (
        <p role="alert" className={styles.rootError}>
          {vm.rootError}
        </p>
      )}
    </AdminCreationDialog>
  );
}
