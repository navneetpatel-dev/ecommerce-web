"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { shippingRatesLabels } from "@/shared/constants/labels/shippingRates";
import { useShippingRateForm } from "../../hooks/shipping/useShippingRateForm.hook";
import type {
  AdminShippingRateRecord,
  ShippingZoneOption,
} from "../../types/shipping/shippingRateRecord.types";
import { AdminShippingRateDialog } from "./AdminShippingRateDialog.component";

interface EditShippingRateProps {
  row: AdminShippingRateRecord;
  zones: ShippingZoneOption[];
  onSaved: () => void;
}

function EditShippingRateDialog({
  row,
  zones,
  onSaved,
  onOpenChange,
}: EditShippingRateProps & {
  onOpenChange: (open: boolean) => void;
}) {
  const form = useShippingRateForm(onSaved, row);
  const zoneOptions =
    row.zoneId && !zones.some((zone) => zone.id === row.zoneId)
      ? [...zones, { id: row.zoneId, name: row.zoneName || row.zoneId }]
      : zones;

  return (
    <AdminShippingRateDialog
      {...form}
      open
      editing
      zones={zoneOptions}
      currentVendorName={
        form.vendorId === row.vendorId ? row.vendorName : undefined
      }
      onOpenChange={onOpenChange}
    />
  );
}

export function AdminEditShippingRateAction({
  row,
  zones,
  onSaved,
}: EditShippingRateProps) {
  const [open, setOpen] = useState(false);
  const openDialog = () => setOpen(true);
  const handleSaved = () => {
    setOpen(false);
    onSaved();
  };

  return (
    <>
      <RowActionButton
        kind="edit"
        icon={Pencil}
        label={shippingRatesLabels.editShippingRate}
        onClick={openDialog}
      />
      {open && (
        <EditShippingRateDialog
          row={row}
          zones={zones}
          onSaved={handleSaved}
          onOpenChange={setOpen}
        />
      )}
    </>
  );
}
