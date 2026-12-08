"use client";

import { ShoppingCart } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useCustomerCart } from "../../api/controls/customerControls.queries";
import { useClientPage } from "../../hooks/controls/useClientPage.hook";
import { AdminPager } from "./AdminPager.component";
import { AdminSectionCard } from "./AdminSectionCard.component";
import { CartAddItemAction } from "./CartAddItemAction.component";
import { AssistedOrderAction } from "./AssistedOrderAction.component";
import { CustomerCartLines } from "./CustomerCartLines.component";
import { SupportCouponAction } from "./SupportCouponAction.component";

const copy = adminCustomerControlsLabels.cart;

/** What is in the customer's cart, with the admin's tools to change it and place the order for them. */
export function CustomerCartTab({
  userId,
  readOnly,
}: {
  userId: string;
  readOnly: boolean;
}) {
  const cart = useCustomerCart(userId);
  const lines = cart.data?.items ?? [];
  const page = useClientPage(lines);
  return (
    <AdminSectionCard
      id={`cart-${userId}`}
      title={copy.title}
      icon={ShoppingCart}
      hint={copy.hint}
      error={cart.error}
      errorFallback={copy.loadFailed}
      onRetry={cart.refetch}
    >
      {cart.isPending ? (
        <Skeleton className={panel.skeletonLg} />
      ) : lines.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <ShoppingCart className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{copy.empty}</p>
        </div>
      ) : (
        <CustomerCartLines userId={userId} lines={page.shown} />
      )}
      <AdminPager
        page={page.page}
        totalPages={page.totalPages}
        onPrevious={page.goPrevious}
        onNext={page.goNext}
      />
      <div className={panel.footerRow}>
        {cart.data ? (
          <p className={panel.lead}>
            {copy.quoteTotal.replace("{amount}", formatInr(cart.data.total))}
          </p>
        ) : null}
        {readOnly ? null : (
          <div className={styles.actions}>
            <CartAddItemAction userId={userId} />
            <AssistedOrderAction
              userId={userId}
              disabled={lines.length === 0}
            />
            <SupportCouponAction userId={userId} />
          </div>
        )}
      </div>
    </AdminSectionCard>
  );
}
