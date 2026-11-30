"use client";

import { UserPlus } from "lucide-react";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { Input } from "@/shared/components/ui/input";
import { LABELS } from "@/shared/constants/labels";
import { adminCreateUserDialogStyles as styles } from "./AdminCreateUserDialog.styles";
import { useAdminCreateUserDialog } from "./useAdminCreateUserDialog.hook";
import { AdminCreateUserAddressFields } from "./AdminCreateUserAddressFields.component";

interface AdminCreateUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

export function AdminCreateUserDialog({
  open,
  onOpenChange,
  onCreated,
}: AdminCreateUserDialogProps) {
  const vm = useAdminCreateUserDialog({ open, onOpenChange, onCreated });
  const {
    register,
    formState: { errors },
  } = vm.form;

  const isPasswordMode = vm.onboardingMode === "PASSWORD";

  return (
    <StatusDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={UserPlus}
      title="Create Customer User"
      description="Create a customer account. By default, a single-use setup link is emailed so the user can set their password and verify their email."
      secondaryAction={{
        label: LABELS.cancel,
        disabled: vm.submitting,
        onClick: vm.handleCancel,
      }}
      primaryAction={{
        label: vm.restoreIfDeleted ? "Restore & Onboard User" : "Create User",
        loading: vm.submitting,
        disabled: vm.submitting,
        onClick: vm.onSubmit,
      }}
    >
      <form className={styles.form} onSubmit={vm.onSubmit}>
        <FormFieldFrame label="Full Name" error={errors.name?.message} required>
          <Input placeholder="e.g. Priya Sharma" {...register("name")} />
        </FormFieldFrame>

        <FormFieldFrame
          label="Email Address"
          error={errors.email?.message}
          required
        >
          <Input
            type="email"
            placeholder="priya@example.com"
            {...register("email")}
          />
        </FormFieldFrame>

        <FormFieldFrame label="Phone (optional)" error={errors.phone?.message}>
          <Input placeholder="+91 98765 43210" {...register("phone")} />
        </FormFieldFrame>

        <FormFieldFrame label="Account Setup Method" required>
          <div className={styles.radioGroup}>
            <label
              htmlFor="create-user-mode-invite"
              className={
                !isPasswordMode ? styles.radioLabelActive : styles.radioLabel
              }
            >
              <input
                id="create-user-mode-invite"
                type="radio"
                name="onboardingMode"
                aria-label="Send Setup Invite"
                checked={!isPasswordMode}
                onChange={vm.handleSelectInvite}
              />
              <span className={styles.radioTextWrap}>
                <span className={styles.radioTitle}>Send Setup Invite</span>
                <span className={styles.radioHint}>
                  User sets password via emailed link
                </span>
              </span>
            </label>
            <label
              htmlFor="create-user-mode-password"
              className={
                isPasswordMode ? styles.radioLabelActive : styles.radioLabel
              }
            >
              <input
                id="create-user-mode-password"
                type="radio"
                name="onboardingMode"
                aria-label="Set Initial Password"
                checked={isPasswordMode}
                onChange={vm.handleSelectPassword}
              />
              <span className={styles.radioTextWrap}>
                <span className={styles.radioTitle}>Set Initial Password</span>
                <span className={styles.radioHint}>
                  Admin defines initial password
                </span>
              </span>
            </label>
          </div>
        </FormFieldFrame>

        {isPasswordMode ? (
          <>
            <FormFieldFrame
              label="Initial Password"
              error={errors.password?.message}
              required
            >
              <Input
                type="password"
                placeholder="Minimum 8 characters"
                {...register("password")}
              />
            </FormFieldFrame>
            <div className={styles.checkboxWrap}>
              <CheckboxField
                id="create-user-must-change"
                label="Require password change on first sign-in"
                checked={vm.mustChangePassword}
                onCheckedChange={vm.handleMustChangePasswordChange}
              />
            </div>
            <div className={styles.checkboxWrap}>
              <CheckboxField
                id="create-user-email-verified"
                label="Mark email as already verified"
                checked={vm.emailVerified}
                onCheckedChange={vm.handleEmailVerifiedChange}
              />
            </div>
          </>
        ) : null}

        <div className={styles.checkboxWrap}>
          <CheckboxField
            id="create-user-add-address"
            label="Add initial shipping address (optional)"
            checked={vm.addInitialAddress}
            onCheckedChange={vm.handleAddInitialAddressChange}
          />
        </div>

        {vm.addInitialAddress ? (
          <AdminCreateUserAddressFields form={vm.form} />
        ) : null}

        <div className={styles.checkboxWrap}>
          <CheckboxField
            id="create-user-marketing"
            label="Opt in to marketing emails"
            checked={vm.emailMarketingConsent}
            onCheckedChange={vm.handleMarketingChange}
          />
        </div>

        {vm.deletedAccountPrompt ? (
          <div className={styles.restoreBox}>
            <CheckboxField
              id="create-user-restore-deleted"
              label="Restore previously deleted account with this email"
              checked={vm.restoreIfDeleted}
              onCheckedChange={vm.handleRestoreChange}
            />
          </div>
        ) : null}

        {vm.rootError ? (
          <p className={styles.rootError}>{vm.rootError}</p>
        ) : null}
      </form>
    </StatusDialog>
  );
}
