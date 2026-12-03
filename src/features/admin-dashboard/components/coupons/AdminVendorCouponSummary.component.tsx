"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInrAmount } from "@/shared/utils/formatting/orderFormat";
import { adminKeys } from "../../api/analytics/admin.queries";

export function AdminVendorCouponSummary({ vendorId }: { vendorId: string }) {
  const summary = useQuery({
    queryKey: [...adminKeys.coupons.all, "absorbed", vendorId],
    enabled: Boolean(vendorId),
    queryFn: () =>
      apiClient.get<{ absorbedDiscountTotal: number }>(
        API.coupons.adminVendorAbsorbedSummary(vendorId),
      ),
  });
  if (!summary.data) return null;
  return (
    <p>
      {formatLabel(LABELS.absorbedDiscountsSummary, {
        amount: formatInrAmount(summary.data.absorbedDiscountTotal),
      })}{" "}
      ({LABELS.absorbedThisPeriod})
    </p>
  );
}
