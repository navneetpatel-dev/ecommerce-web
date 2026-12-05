import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SHIPMENT_STATUS } from "@/shared/constants/statuses";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { TrackingForm } from "../TrackingForm.component";
import { TrackingTimeline } from "../TrackingTimeline.component";
import { TrackingResult } from "../TrackingResult.component";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("TrackingForm", () => {
  it("submits on Enter and clears via the clear button", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const onClear = vi.fn();
    const onChange = vi.fn();

    render(
      <TrackingForm
        trackingNumber="TRK-100"
        onTrackingNumberChange={onChange}
        onSubmit={onSubmit}
        onClear={onClear}
      />,
    );

    const input = screen.getByRole("textbox", { name: /tracking number/i });
    await user.type(input, "{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(1);

    await user.click(
      screen.getByRole("button", { name: "Clear tracking number" }),
    );
    expect(onClear).toHaveBeenCalledTimes(1);
  });
});

describe("TrackingTimeline", () => {
  it("renders Delivered confirmation for DELIVERED", () => {
    render(<TrackingTimeline status={SHIPMENT_STATUS.DELIVERED} />);
    expect(screen.getByText(/shipment delivered/i)).toBeInTheDocument();
  });

  it("renders attempt failed banner for FAILED", () => {
    render(
      <TrackingTimeline
        status={SHIPMENT_STATUS.FAILED}
        failedAttemptCount={2}
      />,
    );
    expect(screen.getByText("Attempt Failed")).toBeInTheDocument();
    expect(screen.getByText(/2 attempts/i)).toBeInTheDocument();
  });

  it("renders RTO and Cancelled banners", () => {
    const { rerender } = render(
      <TrackingTimeline status={SHIPMENT_STATUS.RTO_INITIATED} />,
    );
    expect(screen.getByText(/return to origin initiated/i)).toBeInTheDocument();

    rerender(<TrackingTimeline status={SHIPMENT_STATUS.RTO_DELIVERED} />);
    expect(screen.getByText(/return to origin completed/i)).toBeInTheDocument();

    rerender(<TrackingTimeline status="CANCELLED" />);
    expect(
      screen.getByText(/shipment was cancelled before delivery/i),
    ).toBeInTheDocument();
  });
});

describe("TrackingResult", () => {
  it("prompts guests to sign in on FAILED delivery, and shows reschedule picker for owner", () => {
    useAuthStore.setState({ currentUser: null });
    const failedResult = {
      status: SHIPMENT_STATUS.FAILED,
      lastUpdate: "2026-12-05T10:00:00.000Z",
      trackingNumber: "TRK-FAIL-1",
      carrier: "Delhivery",
      trackingUrl: "https://track.example.com/TRK-FAIL-1",
      failureReason: "Door locked",
      subOrder: { order: { userId: "user-1" } },
    };

    const { rerender } = render(
      <TrackingResult result={failedResult} onReschedule={vi.fn()} />,
    );
    expect(
      screen.getByText(/sign in with the account that placed this order/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /carrier portal/i }),
    ).toHaveAttribute("href", "https://track.example.com/TRK-FAIL-1");

    useAuthStore.setState({
      currentUser: { id: "user-1", role: "CUSTOMER" } as never,
    });
    rerender(<TrackingResult result={failedResult} onReschedule={vi.fn()} />);
    expect(
      screen.queryByText(/sign in with the account that placed this order/i),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/door locked/i)).toBeInTheDocument();
  });
});
