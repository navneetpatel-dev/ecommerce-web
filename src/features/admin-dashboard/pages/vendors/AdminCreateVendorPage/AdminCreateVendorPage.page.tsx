"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { Button } from "@/shared/components/ui/button";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { adminEntityDetailLabels } from "@/shared/constants/labels/adminEntityDetail";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";
import { useAdminCreateVendorPage } from "./useAdminCreateVendorPage.hook";
import { VendorOwnerSection } from "./VendorOwnerSection.component";
import { VendorBusinessSection } from "./VendorBusinessSection.component";
import { VendorBankSection } from "./VendorBankSection.component";

export function AdminCreateVendorPage() {
  return (
    <RequirePermission permission={PERMISSIONS.VENDOR_MANAGE}>
      <AdminCreateVendorContent />
    </RequirePermission>
  );
}

function AdminCreateVendorContent() {
  const vm = useAdminCreateVendorPage();

  return (
    <div className={styles.root}>
      <Link href="/admin/vendors" className={styles.backLink}>
        <ArrowLeft size={14} aria-hidden />
        {adminEntityDetailLabels.backToVendors}
      </Link>

      <header className={styles.header}>
        <h1 className={styles.title}>Create Vendor Store</h1>
        <p className={styles.subtitle}>
          Create a store on behalf of a new or existing customer. The store
          starts in PENDING status and follows the standard KYC verification
          workflow.
        </p>
      </header>

      <form className={styles.form} onSubmit={vm.onSubmit}>
        <VendorOwnerSection
          form={vm.form}
          ownerMode={vm.ownerMode}
          onboardingMode={vm.onboardingMode}
          ownerEmailVerified={vm.ownerEmailVerified}
          ownerMustChangePassword={vm.ownerMustChangePassword}
          customerSearch={vm.customerSearch}
          customerOptions={vm.customerOptions}
          selectNewUserMode={vm.selectNewUserMode}
          selectExistingUserMode={vm.selectExistingUserMode}
          selectInviteMode={vm.selectInviteMode}
          selectPasswordMode={vm.selectPasswordMode}
          handleOwnerEmailVerifiedChange={vm.handleOwnerEmailVerifiedChange}
          handleOwnerMustChangePasswordChange={
            vm.handleOwnerMustChangePasswordChange
          }
          handleCustomerSearchChange={vm.handleCustomerSearchChange}
        />

        <VendorBusinessSection
          form={vm.form}
          categories={vm.categories}
          selectedCategoryIds={vm.selectedCategoryIds}
          requiredDocs={vm.requiredDocs}
          toggleCategory={vm.toggleCategory}
        />

        <VendorBankSection
          form={vm.form}
          nameMismatch={vm.nameMismatch}
          codEnabled={vm.codEnabled}
          handleCodEnabledChange={vm.handleCodEnabledChange}
        />

        {vm.rootError ? (
          <p className={styles.rootError}>{vm.rootError}</p>
        ) : null}

        <div className={styles.actionsBar}>
          <Button
            type="button"
            variant="outline"
            disabled={vm.submitting}
            onClick={vm.handleCancel}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={vm.submitting}>
            {vm.submitting ? "Creating Store..." : "Create Vendor Store"}
          </Button>
        </div>
      </form>
    </div>
  );
}
