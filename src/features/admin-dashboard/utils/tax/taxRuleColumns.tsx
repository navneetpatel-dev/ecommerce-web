import { LABELS } from "@/shared/constants/labels";
import type { TaxRuleRow } from "../../api/tax/tax.api";
import {
  TaxRuleAppliesToCell,
  TaxRuleScopeCell,
} from "../../components/tax/TaxRuleCells.component";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";
import type { ColumnPresentation } from "../../hooks/shared/useAdminDataListView.hook";
import {
  getTaxRuleAppliesToLabel,
  getTaxRuleScopeLabel,
} from "./taxRuleLabels";

export const asTaxRule = (row: AdminDataRow) => row as unknown as TaxRuleRow;

const columnPresentation: ColumnPresentation = {
  categoryName: {
    exportValue: (row) =>
      getTaxRuleScopeLabel(asTaxRule(row)) ?? LABELS.emptyCell,
  },
  appliesToCount: {
    header: LABELS.taxRuleAppliesTo,
    exportValue: (row) => getTaxRuleAppliesToLabel(asTaxRule(row)),
  },
};

const cellOverrides = {
  categoryName: (row: AdminDataRow) => (
    <TaxRuleScopeCell rule={asTaxRule(row)} />
  ),
  appliesToCount: (row: AdminDataRow) => (
    <TaxRuleAppliesToCell rule={asTaxRule(row)} />
  ),
};

export const taxRuleColumns = {
  cellOverrides,
  columnPresentation,
  columnKeys: [
    "categoryName",
    "appliesToCount",
    "hsnCode",
    "gstPercentage",
    "priceBandThreshold",
    "gstPercentageAbove",
    "createdAt",
  ],
};
