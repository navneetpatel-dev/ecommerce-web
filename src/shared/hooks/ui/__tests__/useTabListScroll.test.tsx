import { renderHook, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useTabListScroll } from "../useTabListScroll.hook";

it("reveals the active tab without scrolling its offscreen parent page", async () => {
  const list = document.createElement("div");
  const first = document.createElement("button");
  const second = document.createElement("button");
  list.append(first, second);

  list.getBoundingClientRect = () => new DOMRect(0, 1400, 200, 40);
  first.getBoundingClientRect = () => new DOMRect(180, 1400, 80, 40);
  second.getBoundingClientRect = () => new DOMRect(-24, 1400, 80, 40);
  list.scrollBy = vi.fn();
  first.scrollIntoView = vi.fn();
  second.scrollIntoView = vi.fn();
  first.dataset.state = "active";

  renderHook(() => {
    const { listRef } = useTabListScroll<HTMLDivElement>();
    listRef.current = list;
  });

  expect(list.scrollBy).toHaveBeenCalledWith({
    left: 60,
    top: 0,
    behavior: "auto",
  });
  expect(first.scrollIntoView).not.toHaveBeenCalled();

  first.dataset.state = "inactive";
  second.dataset.state = "active";
  await waitFor(() =>
    expect(list.scrollBy).toHaveBeenLastCalledWith(
      expect.objectContaining({ left: -24, top: 0 }),
    ),
  );
  expect(second.scrollIntoView).not.toHaveBeenCalled();
});
