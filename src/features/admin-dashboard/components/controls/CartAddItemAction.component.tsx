"use client";

import { PackagePlus } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useCartAddItem } from "../../hooks/controls/useCartAddItem.hook";
import { AdminFormAction } from "../shared/AdminFormAction.component";
import { AdminOptionSelect } from "./AdminOptionSelect.component";
import { ProductPickList } from "./ProductPickList.component";

const copy = adminCustomerControlsLabels.cart;

/** Put something in the customer's cart: search the catalogue, pick a product and variant, give a quantity and a reason. */
export function CartAddItemAction({ userId }: { userId: string }) {
  const action = useCartAddItem(userId);
  const picked = Boolean(action.productId);
  return (
    <AdminFormAction
      inline
      label={copy.add}
      icon={PackagePlus}
      dialogTone="brand"
      tone="neutral"
      title={copy.addTitle}
      description={copy.addHint}
      requireReason
      reasonLabel={copy.reason}
      reasonLimits={ADMIN_REASON_LIMITS}
      confirmDisabledHint={action.ready ? undefined : copy.pickProduct}
      onOpen={action.reset}
      onConfirm={action.submit}
    >
      {picked ? (
        <div className={styles.form}>
          <p className={styles.itemTitle}>{action.productName}</p>
          <AdminOptionSelect
            id={`add-variant-${userId}`}
            label={copy.variant}
            value={action.variantId}
            options={action.variantOptions}
            onChange={action.changeVariant}
          />
          <FormFieldFrame label={copy.quantity} htmlFor={`add-qty-${userId}`}>
            <Input
              id={`add-qty-${userId}`}
              inputMode="numeric"
              maxLength={8}
              value={action.quantity}
              onChange={action.changeQuantity}
            />
          </FormFieldFrame>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={action.clearPick}
          >
            {copy.search}
          </Button>
        </div>
      ) : (
        <div className={styles.form}>
          <FormFieldFrame
            label={copy.search}
            htmlFor={`add-search-${userId}`}
            hint={copy.searchHint}
          >
            <Input
              id={`add-search-${userId}`}
              maxLength={100}
              value={action.search}
              onChange={action.changeSearch}
              autoComplete="off"
            />
          </FormFieldFrame>
          {action.searched &&
          !action.searching &&
          action.results.length === 0 ? (
            <p className={styles.itemMeta}>{copy.noResults}</p>
          ) : null}
          <ProductPickList products={action.results} onPick={action.pick} />
        </div>
      )}
    </AdminFormAction>
  );
}
