import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { FormFieldFrame } from "@/shared/components/forms";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { LABELS } from "@/shared/constants/labels";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";

const ALL_STATUSES = "all";

interface ReportStatusSelectProps {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
  hint?: string;
  disabledHint: string;
}

function StatusOptions({ options }: { options: readonly string[] }) {
  return options.map((status) => (
    <SelectItem key={status} value={status}>
      {formatStatusLabel(status)}
    </SelectItem>
  ));
}

export function ReportStatusSelect({
  options,
  value,
  onChange,
  disabled,
  hint,
  disabledHint,
}: ReportStatusSelectProps) {
  const selectStatus = (status: string) =>
    onChange(status === ALL_STATUSES ? "" : status);

  return (
    <FormFieldFrame
      label={LABELS.reportStatus}
      htmlFor="report-status"
      hint={hint}
    >
      <DisabledActionHint disabled={disabled} message={disabledHint} block>
        <Select
          value={value || ALL_STATUSES}
          onValueChange={selectStatus}
          disabled={disabled}
        >
          <SelectTrigger id="report-status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_STATUSES}>
              {LABELS.analyticsFiltersAllStatuses}
            </SelectItem>
            <StatusOptions options={options} />
          </SelectContent>
        </Select>
      </DisabledActionHint>
    </FormFieldFrame>
  );
}
