import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { TaxRuleRow } from "../../api/tax/tax.api";

export function getTaxRuleScopeLabel(rule: TaxRuleRow) {
  return rule.isDefault ? LABELS.taxRulePlatformDefault : rule.categoryName;
}

export function getTaxRuleAppliesToLabel(rule: TaxRuleRow) {
  return rule.appliesToCount === 1
    ? LABELS.taxRuleAppliesToOne
    : formatLabel(LABELS.taxRuleAppliesToCount, {
        count: String(rule.appliesToCount),
      });
}
