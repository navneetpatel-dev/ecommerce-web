import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { useForm } from "react-hook-form";
import { LABELS } from "@/shared/constants/labels";
import { OfferPaymentMethodsField } from "../../components/cashback-offers/CashbackOfferControlledFields.component";
import type { CashbackOfferFormValues } from "../../schemas/cashback-offers/cashbackOfferForm.schema";

function PaymentFields() {
  const form = useForm<CashbackOfferFormValues>({
    defaultValues: { paymentMethods: ["COD"] },
  });
  return <OfferPaymentMethodsField form={form} />;
}

it("makes the saved payment method visible and explains the scope when cleared", async () => {
  render(<PaymentFields />);
  const cod = screen.getByRole("checkbox", {
    name: LABELS.cashbackOfferPayCod,
  });
  expect(cod).toBeChecked();
  expect(
    screen.getByRole("checkbox", { name: LABELS.cashbackOfferPayOnline }),
  ).not.toBeChecked();
  expect(
    screen.queryByText(LABELS.cashbackOfferAllPayments),
  ).not.toBeInTheDocument();

  await userEvent.click(cod);
  expect(screen.getByText(LABELS.cashbackOfferAllPayments)).toBeVisible();
});
