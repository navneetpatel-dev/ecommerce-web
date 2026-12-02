"use client";

import type { FormEvent } from "react";
import { Percent } from "lucide-react";
import type { CategoryOptionData } from "@/features/products";
import { Button } from "@/shared/components/ui/button";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { FormActions } from "@/shared/components/forms";
import { FormError } from "@/shared/components/forms/FormError.component";
import { LABELS } from "@/shared/constants/labels";
import type { TaxRuleRow } from "../../api/tax/tax.api";
import { adminTaxStyles as styles } from "../../styles/tax/adminTax.styles";
import { useTaxRuleForm } from "../../hooks/tax/useTaxRuleForm.hook";
import { TaxRuleFormFields } from "./TaxRuleFormFields.component";
import { TaxChangeReasonField } from "./TaxChangeReasonField.component";
import { useTaxRuleImpact } from "../../hooks/tax/useTaxRuleImpact.hook";
import { proposedTaxRuleChange } from "../../utils/tax/taxRuleChange";
import { MrpImpactNotice } from "../shared/MrpImpactNotice.component";

interface TaxRuleDialogProps {
  open: boolean;
  /** The rule being edited; without it the dialog adds one. */
  rule: TaxRuleRow | null;
  /** Pre-selects this category when adding (opened from a category). */
  initialCategory?: CategoryOptionData | null;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
}

function TaxRuleDialogBody({
  rule,
  initialCategory = null,
  onSaved,
  onCancel,
}: Pick<TaxRuleDialogProps, "rule" | "initialCategory" | "onSaved"> & {
  onCancel: () => void;
}) {
  const form = useTaxRuleForm({ rule, initialCategory, onSaved });
  const impact = useTaxRuleImpact(proposedTaxRuleChange(rule, form.values));
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void form.submit();
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <AppDialogSection
        title="Tax rule configuration"
        hint="Define GST rate, applicability, and change rationale."
        icon={Percent}
      >
        <TaxRuleFormFields
          values={form.values}
          category={form.category}
          errors={form.errors}
          nonStandardRate={form.nonStandardRate}
          ratePercent={form.ratePercent}
          disabled={form.saving}
          isDefaultRule={rule?.isDefault}
          onPatch={form.patch}
          onSelectCategory={form.selectCategory}
          onClearCategory={form.clearCategory}
        />
        <MrpImpactNotice impact={impact} />
        <TaxChangeReasonField
          value={form.reason}
          disabled={form.saving}
          onChange={form.changeReason}
        />
        <FormError
          error={form.submitError}
          fallback={LABELS.couldNotCreateTaxRule}
        />
        <FormActions>
          <Button
            type="button"
            variant="secondary"
            fullWidth="mobile"
            disabled={form.saving}
            onClick={onCancel}
          >
            {LABELS.cancel}
          </Button>
          <DisabledActionHint
            disabled={form.saveBlockedReason !== null && !form.saving}
            message={form.saveBlockedReason ?? ""}
          >
            <Button
              type="submit"
              fullWidth="mobile"
              loading={form.saving}
              disabled={form.saveBlockedReason !== null}
            >
              {LABELS.taxRuleSave}
            </Button>
          </DisabledActionHint>
        </FormActions>
      </AppDialogSection>
    </form>
  );
}

/** Add or edit a tax rule. The body mounts only while open, so each opening starts from a clean form. */
export function TaxRuleDialog({
  open,
  rule,
  initialCategory = null,
  onOpenChange,
  onSaved,
}: TaxRuleDialogProps) {
  const handleCancel = () => onOpenChange(false);

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={Percent}
      eyebrow="Taxation"
      title={rule ? LABELS.taxRuleEditTitle : LABELS.taxRuleAddTitle}
      description={rule ? LABELS.taxRuleEditBody : LABELS.taxRuleAddBody}
      size="lg"
      hideFooter
    >
      {open ? (
        <TaxRuleDialogBody
          rule={rule}
          initialCategory={initialCategory}
          onSaved={onSaved}
          onCancel={handleCancel}
        />
      ) : null}
    </AppDialog>
  );
}
