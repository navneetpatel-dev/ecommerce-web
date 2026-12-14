import { render, renderHook, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OrderMoneyBreakdown } from "../OrderMoneyBreakdown.component";
import { SubOrderCardTotals } from "../../sub-order/SubOrderCard/SubOrderCardTotals.component";
import { useOrderSummaryAside } from "../../../hooks/detail/useOrderSummaryAside.hook";
import type { Order, SubOrder } from "@/shared/api/types";

describe("order display contracts", () => {
  it("summarizes the remaining items and total after cancellations and returns", () => {
    const item = {
      id: "item-1",
      variantId: "variant-1",
      productName: "Item",
      quantity: 1,
      unitPrice: 100,
      lineSubtotal: 100,
      lineTotal: 100,
    };
    const activePart: SubOrder = {
      id: "sub-1",
      orderId: "order-1",
      vendorId: "vendor-1",
      vendor: {
        id: "vendor-1",
        businessName: "Seller",
        slug: "seller",
        logoUrl: null,
      },
      status: "CONFIRMED",
      items: [item],
      subtotal: 100,
      customerTotal: 100,
    };
    const cancelledPart: SubOrder = {
      ...activePart,
      id: "sub-2",
      status: "CANCELLED",
    };
    const order: Order = {
      id: "order-1",
      userId: "customer-1",
      status: "CONFIRMED",
      paymentStatus: "PAID",
      totalAmount: 100,
      discountTotal: 0,
      createdAt: "2026-12-14T00:00:00Z",
      subOrders: [activePart, cancelledPart],
    };
    const { result, rerender } = renderHook(
      (currentOrder: Order) =>
        useOrderSummaryAside({
          order: currentOrder,
          itemCount: 2,
          invoicePending: false,
        }),
      { initialProps: order },
    );
    expect(result.current).toMatchObject({
      moneyHeading: "Remaining order total",
      summaryItemCount: 1,
      itemCopy: "1 item",
    });
    rerender({
      ...order,
      subOrders: [activePart, { ...cancelledPart, status: "CONFIRMED" }],
    });
    expect(result.current).toMatchObject({
      moneyHeading: "What you paid",
      summaryItemCount: 2,
    });

    const returnedPart: SubOrder = {
      ...activePart,
      status: "DELIVERED",
      items: [{ ...item, quantity: 0, lineTotal: 0 }],
    };
    rerender({
      ...order,
      status: "DELIVERED",
      totalAmount: 0,
      originalTotalAmount: 200,
      subOrders: [returnedPart, { ...returnedPart, id: "sub-2" }],
    });
    expect(result.current).toMatchObject({
      moneyHeading: "Remaining order total",
      summaryItemCount: 0,
      itemCopy: "0 items",
    });
  });

  it("does not render zero when paid shipping has no amount", () => {
    render(
      <OrderMoneyBreakdown
        order={{
          totalAmount: 100,
          discountTotal: 0,
          merchandiseSubtotal: 100,
          taxTotal: 18,
          taxDisplayKey: "IGST",
          shippingDisplayKey: "PAID",
        }}
      />,
    );

    expect(screen.getByText("—")).toBeInTheDocument();
    expect(screen.getByText("Includes IGST")).toBeInTheDocument();
    expect(screen.queryByText("₹0")).not.toBeInTheDocument();
  });

  it("uses the sub-order tax key and guards a missing paid amount", () => {
    render(
      <SubOrderCardTotals
        subOrder={
          {
            id: "sub-1",
            orderId: "order-1",
            vendorId: "vendor-1",
            vendor: {
              id: "vendor-1",
              businessName: "Seller",
              slug: "seller",
              logoUrl: null,
            },
            status: "CONFIRMED",
            subtotal: 100,
            shippingDisplayKey: "PAID",
            taxAmount: 18,
            taxDisplayKey: "CGST_SGST",
            customerTotal: 118,
            items: [],
          } satisfies SubOrder
        }
      />,
    );

    expect(screen.getByText("—")).toBeInTheDocument();
    expect(screen.getByText("Includes CGST + SGST")).toBeInTheDocument();
  });
});
