"use client";

import type { UseFormReturn } from "react-hook-form";
import {
  FormFieldFrame,
  PasswordWithRequirements,
} from "@/shared/components/forms";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { Input } from "@/shared/components/ui/input";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";

interface VendorNewOwnerFieldsProps {
  form: UseFormReturn<AdminCreateVendorFormValues>;
  onboardingMode: "INVITE" | "PASSWORD";
  ownerEmailVerified: boolean;
  ownerMustChangePassword: boolean;
  selectInviteMode: () => void;
  selectPasswordMode: () => void;
  handleOwnerEmailVerifiedChange: (checked: boolean) => void;
  handleOwnerMustChangePasswordChange: (checked: boolean) => void;
}

export function VendorNewOwnerFields({
  form,
  onboardingMode,
  ownerEmailVerified,
  ownerMustChangePassword,
  selectInviteMode,
  selectPasswordMode,
  handleOwnerEmailVerifiedChange,
  handleOwnerMustChangePasswordChange,
}: VendorNewOwnerFieldsProps) {
  const {
    register,
    formState: { errors },
  } = form;
  const isPasswordMode = onboardingMode === "PASSWORD";

  return (
    <>
      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="Owner Full Name"
          error={errors.ownerName?.message}
          required
        >
          <Input
            maxLength={120}
            placeholder="e.g. Aarav Mehta"
            {...register("ownerName")}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label="Owner Email"
          error={errors.ownerEmail?.message}
          required
        >
          <Input
            type="email"
            maxLength={255}
            placeholder="aarav@store.com"
            {...register("ownerEmail")}
          />
        </FormFieldFrame>
      </div>
      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="Owner Phone (optional)"
          error={errors.ownerPhone?.message}
        >
          <Input
            maxLength={20}
            placeholder="+91 98765 43210"
            {...register("ownerPhone")}
          />
        </FormFieldFrame>
        <FormFieldFrame label="Owner Setup Method" required>
          <div className={styles.radioGroup}>
            <label
              htmlFor="vendor-onboarding-invite"
              className={
                !isPasswordMode ? styles.radioLabelActive : styles.radioLabel
              }
            >
              <input
                id="vendor-onboarding-invite"
                type="radio"
                className={styles.radioInput}
                name="onboardingMode"
                checked={!isPasswordMode}
                onChange={selectInviteMode}
              />
              <span className={styles.radioTitle}>Send Invite</span>
            </label>
            <label
              htmlFor="vendor-onboarding-password"
              className={
                isPasswordMode ? styles.radioLabelActive : styles.radioLabel
              }
            >
              <input
                id="vendor-onboarding-password"
                type="radio"
                className={styles.radioInput}
                name="onboardingMode"
                checked={isPasswordMode}
                onChange={selectPasswordMode}
              />
              <span className={styles.radioTitle}>Set Password</span>
            </label>
          </div>
        </FormFieldFrame>
      </div>
      {isPasswordMode ? (
        <div className={styles.gridTwo}>
          <FormFieldFrame
            label="Initial Password"
            error={errors.ownerPassword?.message}
            required
          >
            <PasswordWithRequirements value={form.watch("ownerPassword") ?? ""}>
              <Input
                type="password"
                maxLength={128}
                placeholder="Minimum 8 characters"
                {...register("ownerPassword")}
              />
            </PasswordWithRequirements>
          </FormFieldFrame>
          <FormFieldFrame label="Options">
            <CheckboxField
              id="vendor-owner-must-change"
              label="Require password change on first sign-in"
              checked={ownerMustChangePassword}
              onCheckedChange={handleOwnerMustChangePasswordChange}
            />
            <CheckboxField
              id="vendor-owner-email-verified"
              label="Mark owner email as verified"
              checked={ownerEmailVerified}
              onCheckedChange={handleOwnerEmailVerifiedChange}
            />
          </FormFieldFrame>
        </div>
      ) : null}
    </>
  );
}
