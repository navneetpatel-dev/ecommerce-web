import { FormFieldFrame } from "@/shared/components/forms";
import { InfiniteSingleSelect } from "@/shared/components/InfiniteSingleSelect";
import { shippingRatesLabels } from "@/shared/constants/labels/shippingRates";
import {
  fetchShippingZoneOptions,
  useShippingZonePicker,
} from "../../hooks/shipping/useShippingZonePicker.hook";
import type { ShippingZoneOption } from "../../types/shipping/shippingRateRecord.types";

export function ShippingZonePicker({
  value,
  onChange,
  allowNone = false,
  current,
}: {
  value: string;
  onChange: (id: string) => void;
  allowNone?: boolean;
  current?: ShippingZoneOption;
}) {
  const pinnedOption = useShippingZonePicker(value, current);
  const placeholder = allowNone ? "All zones" : shippingRatesLabels.selectZone;
  return (
    <FormFieldFrame label={shippingRatesLabels.zone} required={!allowNone}>
      <InfiniteSingleSelect
        value={value}
        onChange={onChange}
        fetchPage={fetchShippingZoneOptions}
        pinnedOption={pinnedOption}
        allowNone={allowNone}
        noneLabel={placeholder}
        searchable
        placeholder={placeholder}
        searchPlaceholder="Search zones..."
      />
    </FormFieldFrame>
  );
}
