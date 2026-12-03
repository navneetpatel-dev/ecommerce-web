import { adminCreationDialogStyles as shared } from "../../../styles/shared/adminCreationDialog.styles";
export const adminCreateUserDialogStyles = {
  ...shared,
  form: "space-y-5 text-left",
  headerActions: shared.toolbar,
  checkboxWrap: shared.option,
  addressBox: "min-w-0 space-y-4 border-t border-line/60 pt-4",
  restoreBox:
    "rounded-xl border border-warning/40 bg-warning/10 p-4 text-body-sm text-ink",
  rootError: shared.error,
} as const;
