import { zodResolver } from "@hookform/resolvers/zod";
import { FormFieldFrame } from "@/shared/components/forms";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { OfferDateTimePicker } from "../../components/cashback-offers/CashbackOfferControlledFields.component";
import {
  cashbackOfferToFormValues,
  createCashbackOfferFormSchema,
  type CashbackOfferFormValues,
} from "../../schemas/cashback-offers/cashbackOfferForm.schema";

function DateFields({ start }: { start: Date }) {
  const form = useForm<CashbackOfferFormValues>({
    resolver: zodResolver(createCashbackOfferFormSchema(start.toISOString())),
    defaultValues: {
      ...cashbackOfferToFormValues(null),
      name: "Weekend offer",
      startsAt: start.toISOString(),
    },
  });
  return (
    <>
      <OfferDateTimePicker form={form} name="startsAt" id="starts" />
      <FormFieldFrame
        htmlFor="ends"
        error={form.formState.errors.endsAt?.message}
      >
        <OfferDateTimePicker form={form} name="endsAt" id="ends" />
      </FormFieldFrame>
    </>
  );
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-11-20T12:00:00+05:30"));
});

afterEach(() => vi.useRealTimers());

describe("Cashback offer calendar limits", () => {
  it("disables past dates in Starts even when editing an older offer", async () => {
    render(<DateFields start={new Date(2026, 10, 15, 12)} />);
    const start = screen.getByRole("button", { name: /15 Nov 2026/ });
    await userEvent.click(start);

    expect(screen.getByRole("button", { name: "18" })).toBeDisabled();
    // The calendar uses the viewer's local dates; an IST midnight can fall on
    // the preceding local date (for example 19 November at 18:30 in UTC).
    const previousDay = screen.getByRole("button", { name: "19" });
    const lastSlotBeforeToday = new Date(2026, 10, 19, 23, 55);
    const indiaDayBoundary = new Date("2026-11-20T00:00:00+05:30");
    if (lastSlotBeforeToday < indiaDayBoundary) {
      expect(previousDay).toBeDisabled();
    } else {
      expect(previousDay).toBeEnabled();
    }
    expect(screen.getByRole("button", { name: "20" })).toBeEnabled();
    expect(
      screen.getByRole("button", { name: LABELS.previousMonth }),
    ).toBeDisabled();
    expect(start).toHaveTextContent(/15 Nov 2026/);
  });

  it("disables days before Starts and moves a same-day selection to a valid later time", async () => {
    render(<DateFields start={new Date(2026, 10, 25, 18, 25)} />);
    await userEvent.click(
      screen.getByRole("button", { name: LABELS.pickDateTime }),
    );

    expect(screen.getByRole("button", { name: "24" })).toBeDisabled();
    const startDay = screen.getByRole("button", { name: "25" });
    expect(startDay).toBeEnabled();
    await userEvent.click(startDay);

    const end = screen.getByRole("button", { name: /25 Nov 2026, 06:30/ });
    expect(end).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: LABELS.done }));

    await userEvent.click(
      screen.getByRole("button", { name: /25 Nov 2026, 06:25/ }),
    );
    await userEvent.click(screen.getByRole("button", { name: "26" }));
    await userEvent.click(screen.getByRole("button", { name: LABELS.done }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      LABELS.cashbackOfferEndBeforeStart,
    );
    expect(end).toHaveAccessibleDescription(LABELS.cashbackOfferEndBeforeStart);

    await userEvent.click(end);
    expect(screen.getByRole("button", { name: "25" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "26" })).toBeEnabled();
  });

  it("starts in the next month when no selectable time is left on the start day", async () => {
    render(<DateFields start={new Date(2026, 10, 30, 23, 55)} />);
    await userEvent.click(
      screen.getByRole("button", { name: LABELS.pickDateTime }),
    );

    expect(screen.getByText("December 2026")).toBeVisible();
    expect(
      screen.getByRole("button", { name: LABELS.previousMonth }),
    ).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "1" }));
    expect(
      screen.getByRole("button", { name: /1 Dec 2026, 12:00/ }),
    ).toBeVisible();
  });
});
