"use client";

import { AdminCreationRecoveryNotice } from "../../../components/shared/AdminCreationRecoveryNotice.component";
import { UserPlus, UserRound, KeyRound, MapPin } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { Input } from "@/shared/components/ui/input";
import { AdminCreationDialog } from "../../shared/AdminCreationDialog.component";
import { AdminCreationSection } from "../../shared/AdminCreationSection.component";
import { adminCreateUserDialogStyles as styles } from "./AdminCreateUserDialog.styles";
import { useAdminCreateUserDialog } from "./useAdminCreateUserDialog.hook";
import { AdminCreateUserAddressFields } from "./AdminCreateUserAddressFields.component";
import { AdminCreateUserAccessFields } from "./AdminCreateUserAccessFields.component";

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
  return (
    <AdminCreationDialog
      open={open}
      icon={UserPlus}
      title="Create user"
      description="A thoughtful start for a new customer. Add their details and choose how they’ll access their account."
      submitLabel={vm.submitLabel}
      submitting={vm.submitting}
      dirty={vm.form.formState.isDirty}
      onCancel={vm.handleCancel}
      onSubmit={vm.onSubmit}
      disabledReason={vm.disabledReason}
      confirmationTitle={vm.confirmationTitle}
      confirmationDescription={vm.confirmationDescription}
      footerNote={vm.footerNote}
    >
      <AdminCreationSection
        title="Personal details"
        hint="The essentials for their customer account."
        icon={UserRound}
      >
        <FormFieldFrame label="Full Name" error={errors.name?.message} required>
          <Input
            autoComplete="name"
            maxLength={120}
            placeholder="e.g. Priya Sharma"
            {...register("name")}
          />
        </FormFieldFrame>
        <div className={styles.gridTwo}>
          <FormFieldFrame
            label="Email Address"
            error={errors.email?.message}
            required
          >
            <Input
              type="email"
              autoComplete="email"
              maxLength={255}
              placeholder="priya@example.com"
              {...register("email")}
            />
          </FormFieldFrame>
          <FormFieldFrame
            label="Phone (optional)"
            error={errors.phone?.message}
          >
            <Input
              type="tel"
              autoComplete="tel"
              maxLength={20}
              placeholder="+91 98765 43210"
              {...register("phone")}
            />
          </FormFieldFrame>
        </div>
      </AdminCreationSection>
      <AdminCreationSection
        title="Account access"
        hint="Choose an invitation or set an initial password."
        icon={KeyRound}
      >
        <AdminCreateUserAccessFields vm={vm} />
      </AdminCreationSection>
      <AdminCreationSection
        title="Address & preferences"
        hint="Optional details you can also add later."
        icon={MapPin}
      >
        <div className={styles.checkboxWrap}>
          <CheckboxField
            id="create-user-add-address"
            label="Add initial shipping address"
            checked={vm.addInitialAddress}
            onCheckedChange={vm.handleAddInitialAddressChange}
          />
        </div>
        {vm.addInitialAddress && (
          <AdminCreateUserAddressFields form={vm.form} />
        )}
        <div className={styles.checkboxWrap}>
          <CheckboxField
            id="create-user-marketing"
            label="Opt in to marketing emails"
            checked={vm.emailMarketingConsent}
            onCheckedChange={vm.handleMarketingChange}
          />
        </div>
      </AdminCreationSection>
      {vm.deletedAccountPrompt && (
        <div className={styles.restoreBox}>
          <CheckboxField
            id="create-user-restore-deleted"
            label="Restore previously deleted account with this email"
            checked={vm.restoreIfDeleted}
            onCheckedChange={vm.handleRestoreChange}
          />
        </div>
      )}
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
