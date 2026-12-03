import type { UseFormReturn } from "react-hook-form";
import { AdminVendorFilterSelect } from "../../vendors/AdminVendorFilterSelect.component";
import { CreateCouponForm } from "../CreateCouponForm.component";
import type { CouponFormInput } from "../../../schemas/coupons/coupons.schema";

export function CouponCreateFields({
  form,
  isPending,
  vendorMode,
  ownerId,
  onOwnerChange,
}: {
  form: UseFormReturn<CouponFormInput>;
  isPending: boolean;
  vendorMode: boolean;
  ownerId: string;
  onOwnerChange?: (id: string) => void;
}) {
  return (
    <>
      {vendorMode && onOwnerChange ? (
        <AdminVendorFilterSelect
          value={ownerId}
          onChange={onOwnerChange}
          label="Coupon owner"
          status="APPROVED"
          allowNone={false}
          required
        />
      ) : null}
      {!vendorMode || ownerId ? (
        <CreateCouponForm
          form={form}
          isPending={isPending}
          vendorMode={vendorMode}
          vendorId={ownerId || null}
        />
      ) : null}
    </>
  );
}
