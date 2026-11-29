import { render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { LABELS } from "@/shared/constants/labels";
import { useAdminProductRowActions } from "../../hooks/vendors/useAdminProductRowActions";

const editor = {
  openPreview: vi.fn(),
  openEdit: vi.fn(),
  openVariants: vi.fn(),
  openSubmit: vi.fn(),
} as never;

describe("archiving a vendor's listing", () => {
  afterEach(() => vi.restoreAllMocks());

  it("names the product in the question, not its seller", async () => {
    const { result } = renderHook(() => useAdminProductRowActions(editor));
    const row = { id: "p1", status: "LIVE", name: "Kettle" };
    render(
      <>{result.current({ ...row, businessName: "Kettle House" }, vi.fn())}</>,
    );
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: LABELS.archive }));

    expect(screen.getByRole("dialog")).toHaveTextContent('"Kettle"');
    expect(screen.getByRole("dialog")).not.toHaveTextContent("Kettle House");
  });

  it("asks for a reason of at least 10 characters and sends it", async () => {
    const post = vi.spyOn(apiClient, "post").mockResolvedValue({} as never);
    const reload = vi.fn();
    const { result } = renderHook(() => useAdminProductRowActions(editor));
    render(<>{result.current({ id: "p1", status: "LIVE" }, reload)}</>);
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: LABELS.archive }));
    const confirm = () =>
      screen.getAllByRole("button", { name: LABELS.archive }).at(-1)!;
    const reason = screen.getByRole("textbox");
    expect(confirm()).toBeDisabled();
    await user.type(reason, "too short");
    expect(confirm()).toBeDisabled();
    expect(post).not.toHaveBeenCalled();

    await user.type(reason, " to send");
    await user.click(confirm());

    expect(post).toHaveBeenCalledWith(API.products.archive("p1"), {
      reason: "too short to send",
    });
    expect(reload).toHaveBeenCalled();
  });
});
