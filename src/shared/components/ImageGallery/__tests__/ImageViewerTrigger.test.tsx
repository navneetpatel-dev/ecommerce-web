import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ImageViewerTrigger } from "../ImageViewerTrigger.component";

const photos = [
  { id: "front", url: "/front.jpg" },
  { id: "side", url: "/side.jpg" },
  { id: "back", url: "/back.jpg" },
];

it("opens the clicked image, keeps the group local and returns focus without activating its row", async () => {
  const onRowClick = vi.fn();
  render(
    <table>
      <tbody>
        <tr onClick={onRowClick}>
          <td>
            <ImageViewerTrigger items={photos} index={1} title="Product photos">
              Side photo
            </ImageViewerTrigger>
          </td>
        </tr>
      </tbody>
    </table>,
  );

  const opener = screen.getByRole("button", { name: "View larger image" });
  fireEvent.click(opener);
  const dialog = within(
    await screen.findByRole("dialog", { name: "Product photos" }),
  );
  const previous = dialog.getByRole("button", { name: "Previous image" });
  const next = dialog.getByRole("button", { name: "Next image" });
  expect(dialog.getByText("2 / 3")).toBeInTheDocument();
  expect(dialog.getAllByRole("tab")).toHaveLength(3);

  fireEvent.click(next);
  expect(dialog.getByText("3 / 3")).toBeInTheDocument();
  expect(next).toBeDisabled();
  fireEvent.click(previous);
  fireEvent.click(previous);
  expect(dialog.getByText("1 / 3")).toBeInTheDocument();
  expect(previous).toBeDisabled();
  fireEvent.click(dialog.getByRole("button", { name: "Close" }));
  await waitFor(() => expect(opener).toHaveFocus());
  expect(onRowClick).not.toHaveBeenCalled();
});
