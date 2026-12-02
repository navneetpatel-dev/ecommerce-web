import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import {
  TicketRatedBanner,
  TicketRatingSection,
} from "../TicketRatingSection.component";

it("selects and submits exactly one named rating by keyboard", async () => {
  const submitRating = vi.fn();
  const user = userEvent.setup();

  function RatingForm() {
    const [rating, setRating] = useState("5");
    return (
      <TicketRatingSection
        rating={rating}
        onRatingChange={setRating}
        ratePending={false}
        onSubmit={async () => {
          submitRating(rating);
        }}
      />
    );
  }

  render(<RatingForm />);
  const group = within(
    screen.getByRole("radiogroup", { name: "Rate this resolution" }),
  );
  expect(group.getAllByRole("radio")).toHaveLength(5);

  await user.tab();
  expect(group.getByRole("radio", { name: "5 of 5 stars" })).toHaveFocus();
  await user.keyboard("{ArrowLeft}");
  await group.findByRole("radio", { name: "4 of 5 stars", checked: true });
  await user.keyboard("{ArrowLeft}");
  const selected = await group.findByRole("radio", {
    name: "3 of 5 stars",
    checked: true,
  });
  expect(selected).toHaveFocus();
  expect(group.getAllByRole("radio", { checked: true })).toEqual([selected]);
  await user.tab();
  expect(screen.getByRole("button", { name: "Submit rating" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(submitRating).toHaveBeenCalledWith("3");
});

it("announces the saved score once", () => {
  render(<TicketRatedBanner rating={3} />);
  expect(screen.getByRole("img", { name: "3 of 5 stars" })).toBeVisible();
});
