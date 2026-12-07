import {
  FormFieldFrame,
  PasswordWithRequirements,
} from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import type { useAdminCreateUserDialog } from "./useAdminCreateUserDialog.hook";
import { adminCreateUserDialogStyles as styles } from "./AdminCreateUserDialog.styles";

export function AdminCreateUserAccessFields({
  vm,
}: {
  vm: ReturnType<typeof useAdminCreateUserDialog>;
}) {
  const {
    register,
    watch,
    formState: { errors },
  } = vm.form;
  const passwordValue = watch("password") ?? "";
  const isPasswordMode = vm.isPasswordMode;
  return (
    <>
      {" "}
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
              className={styles.radioInput}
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
              className={styles.radioInput}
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
            <PasswordWithRequirements value={passwordValue}>
              <Input
                type="password"
                maxLength={128}
                placeholder="Minimum 8 characters"
                {...register("password")}
              />
            </PasswordWithRequirements>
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
    </>
  );
}
