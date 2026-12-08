import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { AdminPager } from "../../components/controls/AdminPager.component";
import { useClientPage } from "../../hooks/controls/useClientPage.hook";
import { useCursorPager } from "../../hooks/controls/useCursorPager.hook";
import { usePager } from "../../hooks/controls/usePager.hook";

const copy = adminControlsLabels.activity;
const rows = (n: number) => Array.from({ length: n }, (_, index) => index);

describe("paging on the detail pages", () => {
  it("goes back to the first page on reset", () => {
    const { result } = renderHook(() => usePager());
    act(() => result.current.goNext());
    expect(result.current.page).toBe(2);
    act(() => result.current.reset());
    expect(result.current.page).toBe(1);
  });

  it("steps back when the last row of the last page is removed", () => {
    const { result, rerender } = renderHook(
      ({ items }) => useClientPage(items, 10),
      { initialProps: { items: rows(11) } },
    );
    act(() => result.current.goNext());
    expect(result.current.shown).toEqual([10]);
    rerender({ items: rows(10) });
    expect(result.current.page).toBe(1);
    expect(result.current.shown).toHaveLength(10);
  });

  it("walks a cursor list forwards and back again", () => {
    const { result } = renderHook(() => useCursorPager());
    act(() => result.current.goNext("b"));
    act(() => result.current.goNext("c"));
    expect([result.current.page, result.current.cursor]).toEqual([3, "c"]);
    act(() => result.current.goPrevious());
    expect(result.current.cursor).toBe("b");
    act(() => result.current.goNext(null));
    expect(result.current.page).toBe(2);
  });

  it("hides the pager when everything fits", () => {
    const { container } = render(
      <AdminPager
        page={1}
        totalPages={1}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("pages a cursor list without a page count", async () => {
    const onNext = vi.fn();
    render(
      <AdminPager page={1} hasNext onPrevious={vi.fn()} onNext={onNext} />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Page 1");
    expect(screen.getByRole("button", { name: copy.previous })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: copy.next }));
    expect(onNext).toHaveBeenCalled();
  });
});
