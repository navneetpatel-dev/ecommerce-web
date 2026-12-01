"use client";

import { VendorCreationCustomerSelect } from "./VendorCreationSelects.component";
import { UserRound } from "lucide-react";
import { AdminCreationSection } from "../../../components/shared/AdminCreationSection.component";
import type { UseFormReturn } from "react-hook-form";
import { FormFieldFrame } from "@/shared/components/forms";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";
import { VendorNewOwnerFields } from "./VendorNewOwnerFields.component";

interface VendorOwnerSectionProps {
  form: UseFormReturn<AdminCreateVendorFormValues>;
  ownerMode: "NEW_USER" | "EXISTING_USER";
  onboardingMode: "INVITE" | "PASSWORD";
  ownerEmailVerified: boolean;
  ownerMustChangePassword: boolean;
  selectNewUserMode: () => void;
  selectExistingUserMode: () => void;
  selectInviteMode: () => void;
  selectPasswordMode: () => void;
  handleOwnerEmailVerifiedChange: (checked: boolean) => void;
  handleOwnerMustChangePasswordChange: (checked: boolean) => void;
}

export function VendorOwnerSection({
  form,
  ownerMode,
  onboardingMode,
  ownerEmailVerified,
  ownerMustChangePassword,
  selectNewUserMode,
  selectExistingUserMode,
  selectInviteMode,
  selectPasswordMode,
  handleOwnerEmailVerifiedChange,
  handleOwnerMustChangePasswordChange,
}: VendorOwnerSectionProps) {
  const {
    formState: { errors },
  } = form;
  const isExistingOwner = ownerMode === "EXISTING_USER";

  return (
    <AdminCreationSection
      title="Store owner"
      hint="Create an owner account or link an existing customer."
      icon={UserRound}
    >
      <div className={styles.radioGroup}>
        <label
          htmlFor="vendor-owner-mode-new"
          className={
            !isExistingOwner ? styles.radioLabelActive : styles.radioLabel
          }
        >
          <input
            id="vendor-owner-mode-new"
            type="radio"
            className={styles.radioInput}
            name="ownerMode"
            aria-label="Create New Owner"
            checked={!isExistingOwner}
            onChange={selectNewUserMode}
          />
          <span className={styles.radioTextWrap}>
            <span className={styles.radioTitle}>Create New Owner</span>
            <span className={styles.radioHint}>
              Create an account for the person managing this store.
            </span>
          </span>
        </label>
        <label
          htmlFor="vendor-owner-mode-existing"
          className={
            isExistingOwner ? styles.radioLabelActive : styles.radioLabel
          }
        >
          <input
            id="vendor-owner-mode-existing"
            type="radio"
            className={styles.radioInput}
            name="ownerMode"
            aria-label="Link Existing Customer"
            checked={isExistingOwner}
            onChange={selectExistingUserMode}
          />
          <span className={styles.radioTextWrap}>
            <span className={styles.radioTitle}>Link Existing Customer</span>
            <span className={styles.radioHint}>
              Use an active customer who is not yet linked to a store.
            </span>
          </span>
        </label>
      </div>

      {isExistingOwner ? (
        <FormFieldFrame
          label="Select Customer"
          htmlFor="vendor-existing-customer"
          error={errors.existingUserId?.message}
          required
        >
          <VendorCreationCustomerSelect form={form} />
        </FormFieldFrame>
      ) : (
        <VendorNewOwnerFields
          form={form}
          onboardingMode={onboardingMode}
          ownerEmailVerified={ownerEmailVerified}
          ownerMustChangePassword={ownerMustChangePassword}
          selectInviteMode={selectInviteMode}
          selectPasswordMode={selectPasswordMode}
          handleOwnerEmailVerifiedChange={handleOwnerEmailVerifiedChange}
          handleOwnerMustChangePasswordChange={
            handleOwnerMustChangePasswordChange
          }
        />
      )}
    </AdminCreationSection>
  );
}
