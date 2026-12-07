"use client";

import { Wallet } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useAdjustBalance } from "../../hooks/controls/useAdjustBalance.hook";
import { ADJUSTMENT_REASON_CODES } from "../../types/controls/customerControls.types";
import { AdminFormAction } from "../shared/AdminFormAction.component";
import { AdminOptionSelect } from "./AdminOptionSelect.component";

const copy = adminCustomerControlsLabels.wallet;
const KINDS = [
  { value: "WALLET", label: copy.kindWallet },
  { value: "CASHBACK", label: copy.kindCashback },
];
const DIRECTIONS = [
  { value: "CREDIT", label: copy.credit },
  { value: "DEBIT", label: copy.debit },
];
const REASONS = ADJUSTMENT_REASON_CODES.map((code) => ({
  value: code,
  label: copy.reasonCodes[code],
}));

/** Credit or debit a customer's wallet or cashback, with a reason code and a written note. */
export function AdjustBalanceAction({
  userId,
  name,
}: {
  userId: string;
  name: string;
}) {
  const action = useAdjustBalance(userId);
  return (
    <AdminFormAction
      inline
      label={copy.adjust}
      icon={Wallet}
      dialogTone="brand"
      tone="neutral"
      title={formatLabel(copy.adjustTitle, { name })}
      description={copy.adjustBody}
      requireReason
      reasonLabel={copy.note}
      reasonLimits={ADMIN_REASON_LIMITS}
      confirmDisabledHint={action.ready ? undefined : copy.amount}
      onOpen={action.reset}
      onConfirm={action.submit}
    >
      <div className={styles.formRow}>
        <AdminOptionSelect
          id={`adjust-kind-${userId}`}
          label={copy.kind}
          value={action.kind}
          options={KINDS}
          onChange={action.changeKind}
        />
        <AdminOptionSelect
          id={`adjust-dir-${userId}`}
          label={copy.direction}
          value={action.direction}
          options={DIRECTIONS}
          onChange={action.changeDirection}
        />
      </div>
      <div className={styles.formRow}>
        <FormFieldFrame label={copy.amount} htmlFor={`adjust-amount-${userId}`}>
          <Input
            id={`adjust-amount-${userId}`}
            inputMode="decimal"
            maxLength={16}
            value={action.amount}
            onChange={action.changeAmount}
          />
        </FormFieldFrame>
        <AdminOptionSelect
          id={`adjust-reason-${userId}`}
          label={copy.reasonCode}
          value={action.reasonCode}
          options={REASONS}
          onChange={action.changeReasonCode}
        />
      </div>
    </AdminFormAction>
  );
}
