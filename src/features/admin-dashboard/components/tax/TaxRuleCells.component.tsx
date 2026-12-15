import { Badge } from "@/shared/components/ui/badge";
import type { TaxRuleRow } from "../../api/tax/tax.api";
import {
  getTaxRuleAppliesToLabel,
  getTaxRuleScopeLabel,
} from "../../utils/tax/taxRuleLabels";

export function TaxRuleScopeCell({ rule }: { rule: TaxRuleRow }) {
  const label = getTaxRuleScopeLabel(rule);
  return rule.isDefault ? <Badge>{label}</Badge> : <span>{label}</span>;
}

export function TaxRuleAppliesToCell({ rule }: { rule: TaxRuleRow }) {
  return <span>{getTaxRuleAppliesToLabel(rule)}</span>;
}
