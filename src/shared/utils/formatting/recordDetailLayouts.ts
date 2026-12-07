import type { RecordDetailField } from "./recordDetails";
import { operationsLayouts } from "./detailLayoutsOperations";
import { catalogRewardsLayouts } from "./detailLayoutsCatalogRewards";
import { feedbackVendorLayouts } from "./detailLayoutsFeedbackVendors";
import { financeAccountLayouts } from "./detailLayoutsFinanceAccounts";

/** The record families that share detail rendering but have different reading orders. */
export interface DetailSection {
  title: string;
  fields: readonly string[];
}

export interface DetailLayout {
  title: string;
  titleFields?: readonly string[];
  titlePrefix?: string;
  summary?: readonly string[];
  sections: readonly DetailSection[];
  formatField?: (field: RecordDetailField) => RecordDetailField;
  restrictToLayout?: boolean;
}

export const detailLayouts = {
  ...operationsLayouts,
  ...catalogRewardsLayouts,
  ...feedbackVendorLayouts,
  ...financeAccountLayouts,
} satisfies Record<string, DetailLayout>;

export type DetailLayoutKind = keyof typeof detailLayouts;
export type RecordDetailPresentation = DetailLayoutKind | DetailLayout;
