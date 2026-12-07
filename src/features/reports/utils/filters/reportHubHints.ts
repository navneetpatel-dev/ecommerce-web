import { LABELS } from "@/shared/constants/labels";
import {
  exportFilterDisableHint,
  type ExportDisableHintContext,
} from "../export/exportDisableHint";

interface ReportHubHintInput {
  loading: boolean;
  reportType: string | null | undefined;
  dateError: string;
  controlsDisabled: boolean;
  exportHub: ExportDisableHintContext;
}

/** Which of the report screen's buttons are locked, and the hint to show for each. */
export function reportHubHints({
  loading,
  reportType,
  dateError,
  controlsDisabled,
  exportHub,
}: ReportHubHintInput) {
  const filterHint = loading
    ? LABELS.reportWaitForLoad
    : exportFilterDisableHint(exportHub);
  const loadDisabled =
    loading || !reportType || Boolean(dateError) || controlsDisabled;
  const exportDisabled = loading || !reportType || Boolean(dateError);
  const loadHint =
    filterHint ||
    (!reportType ? LABELS.reportSelectToEnableFilters : dateError);
  return { filterHint, loadDisabled, exportDisabled, loadHint };
}
