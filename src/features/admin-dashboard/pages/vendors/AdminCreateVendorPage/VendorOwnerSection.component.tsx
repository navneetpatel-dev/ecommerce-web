"use client";

import type { ChangeEvent } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { CurrentUser } from "@/shared/api/types";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";
import { VendorNewOwnerFields } from "./VendorNewOwnerFields.component";

interface VendorOwnerSectionProps {
  form: UseFormReturn<AdminCreateVendorFormValues>;
  ownerMode: "NEW_USER" | "EXISTING_USER";
  onboardingMode: "INVITE" | "PASSWORD";
  ownerEmailVerified: boolean;
  ownerMustChangePassword: boolean;
  customerSearch: string;
  customerOptions: CurrentUser[];
  selectNewUserMode: () => void;
  selectExistingUserMode: () => void;
  selectInviteMode: () => void;
  selectPasswordMode: () => void;
  handleOwnerEmailVerifiedChange: (checked: boolean) => void;
  handleOwnerMustChangePasswordChange: (checked: boolean) => void;
  handleCustomerSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function VendorOwnerSection({
  form,
  ownerMode,
  onboardingMode,
  ownerEmailVerified,
  ownerMustChangePassword,
  customerSearch,
  customerOptions,
  selectNewUserMode,
  selectExistingUserMode,
  selectInviteMode,
  selectPasswordMode,
  handleOwnerEmailVerifiedChange,
  handleOwnerMustChangePasswordChange,
  handleCustomerSearchChange,
}: VendorOwnerSectionProps) {
  const {
    register,
    formState: { errors },
  } = form;
  const isExistingOwner = ownerMode === "EXISTING_USER";

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>1. Store Owner Account</h2>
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
            name="ownerMode"
            aria-label="Create New Owner"
            checked={!isExistingOwner}
            onChange={selectNewUserMode}
          />
          <span className={styles.radioTextWrap}>
            <span className={styles.radioTitle}>Create New Owner</span>
            <span className={styles.radioHint}>
              Creates a VENDOR_OWNER user and sends setup invite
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
            name="ownerMode"
            aria-label="Link Existing Customer"
            checked={isExistingOwner}
            onChange={selectExistingUserMode}
          />
          <span className={styles.radioTextWrap}>
            <span className={styles.radioTitle}>Link Existing Customer</span>
            <span className={styles.radioHint}>
              Upgrades an active unlinked customer to VENDOR_OWNER
            </span>
          </span>
        </label>
      </div>

      {isExistingOwner ? (
        <div className={styles.gridTwo}>
          <FormFieldFrame label="Search Customer">
            <Input
              placeholder="Search by name or email..."
              value={customerSearch}
              onChange={handleCustomerSearchChange}
            />
          </FormFieldFrame>
          <FormFieldFrame
            label="Select Customer"
            error={errors.existingUserId?.message}
            required
          >
            <select
              className={styles.selectInput}
              {...register("existingUserId")}
            >
              <option value="">Choose a customer...</option>
              {customerOptions.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>
          </FormFieldFrame>
        </div>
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
    </section>
  );
}
