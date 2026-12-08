"use client";

import { ADMIN_REASON_LIMITS } from "../../../constants/reasonLimits";
import { Eraser, Pencil, UserCog } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { LABELS, ROLES } from "@/shared/constants/labels";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { CurrentUser } from "@/shared/api/types";
import { adminPanelStyles as panel } from "../../../styles/controls/adminDetailLayout.styles";
import { adminUserDetailStyles as profileStyles } from "../../../pages/users/adminUserDetail.styles";
import { userSecurityStyles as styles } from "../../../styles/controls/userSecurity.styles";
import { useUserAnonymize } from "../../../hooks/controls/useUserAnonymize.hook";
import { useUserEditDetails } from "../../../hooks/controls/useUserEditDetails.hook";
import { AdminConfirmAction } from "../../shared/AdminConfirmAction.component";
import { AdminFormAction } from "../../shared/AdminFormAction.component";

const copy = adminControlsLabels.account;

interface UserAccountDataCardProps {
  user: CurrentUser;
  readOnly: boolean;
  onChanged: () => void;
}

/** Correct a customer's details, download their data, or anonymize the account. Customers only. */
export function UserAccountDataCard({
  user,
  readOnly,
  onChanged,
}: UserAccountDataCardProps) {
  const edit = useUserEditDetails(user, onChanged);
  const anonymize = useUserAnonymize(user.id, user.email, onChanged);
  if (user.role !== ROLES.CUSTOMER) return null;
  const anonymized = Boolean(user.anonymizedAt);

  return (
    <section
      className={profileStyles.cardSection}
      aria-labelledby={`account-${user.id}`}
    >
      <div className={profileStyles.cardHeader}>
        <div className={panel.titleRow}>
          <UserCog className={panel.titleIcon} aria-hidden />
          <h2
            id={`account-${user.id}`}
            className={profileStyles.cardSectionTitle}
          >
            {copy.title}
          </h2>
        </div>
      </div>
      <p className={panel.hint}>
        {anonymized ? copy.anonymizedNotice : copy.hint}
      </p>
      <div className={styles.actions}>
        {readOnly || anonymized ? null : (
          <>
            <AdminFormAction
              inline
              label={copy.edit}
              confirmLabel={LABELS.save}
              icon={Pencil}
              dialogTone="brand"
              tone="neutral"
              title={formatLabel(copy.editTitle, { name: user.name })}
              description={copy.editBody}
              requireReason
              reasonLabel={copy.reason}
              reasonLimits={ADMIN_REASON_LIMITS}
              confirmDisabledHint={edit.changed ? undefined : copy.editNothing}
              onOpen={edit.reset}
              onConfirm={edit.save}
            >
              <FormFieldFrame
                label={copy.name}
                htmlFor={`edit-name-${user.id}`}
                counter={{ value: edit.name, max: 120 }}
              >
                <Input
                  id={`edit-name-${user.id}`}
                  value={edit.name}
                  onChange={edit.changeName}
                  maxLength={120}
                />
              </FormFieldFrame>
              <FormFieldFrame
                label={copy.phone}
                htmlFor={`edit-phone-${user.id}`}
                counter={{ value: edit.phone, max: 20 }}
              >
                <Input
                  id={`edit-phone-${user.id}`}
                  value={edit.phone}
                  onChange={edit.changePhone}
                  maxLength={20}
                />
              </FormFieldFrame>
              <FormFieldFrame
                label={copy.email}
                htmlFor={`edit-email-${user.id}`}
                counter={{ value: edit.email, max: 255 }}
              >
                <Input
                  id={`edit-email-${user.id}`}
                  type="email"
                  value={edit.email}
                  onChange={edit.changeEmail}
                  maxLength={255}
                />
              </FormFieldFrame>
            </AdminFormAction>
            <AdminConfirmAction
              inline
              label={copy.anonymize}
              icon={Eraser}
              dialogVariant="danger"
              tone="danger"
              title={formatLabel(copy.anonymizeTitle, { name: user.name })}
              description={copy.anonymizeBody}
              requireReason
              reasonLabel={copy.reason}
              reasonLimits={ADMIN_REASON_LIMITS}
              confirmDisabledHint={anonymize.hint}
              onOpen={anonymize.reset}
              onConfirm={anonymize.confirm}
            >
              <FormFieldFrame
                label={copy.confirmEmail}
                htmlFor={`anonymize-${user.id}`}
                required
                counter={{ value: anonymize.typed, max: 255 }}
              >
                <Input
                  id={`anonymize-${user.id}`}
                  type="email"
                  maxLength={255}
                  value={anonymize.typed}
                  onChange={anonymize.changeTyped}
                  autoComplete="off"
                />
              </FormFieldFrame>
            </AdminConfirmAction>
          </>
        )}
      </div>
    </section>
  );
}
