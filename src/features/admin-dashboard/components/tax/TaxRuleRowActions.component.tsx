"use client";

import { Pencil } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { ADMIN_NOTE_LIMITS } from "@/features/products";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { TaxRuleRow } from "../../api/tax/tax.api";
import { taxRuleDeleteBody } from "../../utils/tax/taxRuleDeleteBody";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { TaxRuleDeleteImpact } from "./TaxRuleDeleteImpact.component";

interface TaxRuleRowActionsProps {
  rule: TaxRuleRow;
  onEdit: (rule: TaxRuleRow) => void;
  onDelete: (rule: TaxRuleRow, reason: string) => Promise<unknown>;
}

/** Edit and delete for one tax rule; the delete wording says who is affected. */
export function TaxRuleRowActions({
  rule,
  onEdit,
  onDelete,
}: TaxRuleRowActionsProps) {
  const handleEdit = () => onEdit(rule);
  const handleDelete = (reason?: string) => onDelete(rule, reason ?? "");
  const body = formatLabel(taxRuleDeleteBody(rule), {
    name: rule.categoryName ?? "",
    count: String(rule.appliesToCount),
  });

  return (
    <>
      <RowActionButton
        kind="edit"
        icon={Pencil}
        label={LABELS.edit}
        onClick={handleEdit}
      />
      <AdminConfirmAction
        label={LABELS.delete}
        dialogVariant="danger"
        title={LABELS.confirmDeleteTaxTitle}
        description={
          <>
            {body}
            <TaxRuleDeleteImpact ruleId={rule.id} />
          </>
        }
        requireReason
        reasonLabel={LABELS.taxChangeReason}
        reasonHint={LABELS.taxChangeReasonRequired}
        reasonLimits={{
          min: ADMIN_NOTE_LIMITS.MIN,
          max: ADMIN_NOTE_LIMITS.MAX,
        }}
        onConfirm={handleDelete}
      />
    </>
  );
}
