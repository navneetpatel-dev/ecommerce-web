import { fireEvent, render, screen } from "@testing-library/react";
import { Bug, LifeBuoy, Package } from "lucide-react";
import { expect, it, vi } from "vitest";
import { GlanceRow } from "../GlanceRow.component";

it("keeps the Orders count and action in one keyboard-accessible button", () => {
  const onDetails = vi.fn();
  render(
    <ul>
      <GlanceRow
        icon={Package}
        label="Orders"
        count="44"
        onDetails={onDetails}
      />
    </ul>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Orders 44 Details" }));
  expect(onDetails).toHaveBeenCalledOnce();
});

it("gives support and bug reports distinct, full-row links", () => {
  render(
    <ul>
      <GlanceRow
        icon={LifeBuoy}
        label="Support tickets"
        href="/support/tickets"
      />
      <GlanceRow
        icon={Bug}
        label="Bug reports"
        description="Report a bug"
        href="/support/bug-reports"
      />
    </ul>,
  );

  expect(
    screen.getByRole("link", { name: "Support tickets View" }),
  ).toHaveAttribute("href", "/support/tickets");
  expect(
    screen.getByRole("link", { name: "Bug reports Report a bug View" }),
  ).toHaveAttribute("href", "/support/bug-reports");
});
