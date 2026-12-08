"use client";

import { PackagePlus } from "lucide-react";
import { InfiniteMultiSelect } from "@/shared/components/InfiniteMultiSelect";
import { FormFieldFrame } from "@/shared/components/forms";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { productPickerApi } from "../../api/controls/productPicker.api";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { useCartAddItem } from "../../hooks/controls/useCartAddItem.hook";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { AdminFormAction } from "../shared/AdminFormAction.component";
import { CartAddSelectedList } from "./CartAddSelectedList.component";

const copy = adminCustomerControlsLabels.cart;

/** Put one or more items in the customer's cart using infinite-scroll search and multi-select. */
export function CartAddItemAction({ userId }: { userId: string }) {
  const action = useCartAddItem(userId);
  return (
    <AdminFormAction
      inline
      label={copy.add}
      icon={PackagePlus}
      dialogTone="brand"
      tone="neutral"
      size="lg"
      title={copy.addTitle}
      description={copy.addHint}
      requireReason
      reasonLabel={copy.reason}
      reasonLimits={ADMIN_REASON_LIMITS}
      confirmDisabledHint={action.ready ? undefined : copy.pickProduct}
      onOpen={action.reset}
      onConfirm={action.submit}
    >
      <div className={styles.form}>
        <FormFieldFrame
          label={copy.search}
          htmlFor={`cart-add-${userId}-search`}
        >
          <InfiniteMultiSelect
            value={action.selectedIds}
            onChange={action.changeSelection}
            fetchPage={productPickerApi.searchPage}
            searchPlaceholder={copy.search}
            emptyMessage={copy.noResults}
            idPrefix={`cart-add-${userId}`}
          />
        </FormFieldFrame>
        <CartAddSelectedList
          items={action.selectedItems}
          onVariantChange={action.changeVariant}
          onQuantityChange={action.changeQuantity}
          onRemove={action.removeProduct}
        />
      </div>
    </AdminFormAction>
  );
}
