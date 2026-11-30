import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { expect, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";

/** A department with a category and a category under that: every level there can be. */
export const categoryTreeFixture = [
  {
    id: "dept",
    name: "Electronics",
    slug: "electronics",
    children: [
      {
        id: "sub",
        name: "Audio",
        slug: "audio",
        children: [{ id: "leaf", name: "Speakers", slug: "speakers" }],
      },
    ],
  },
];

/** Renders a screen part, opens its category dropdown and expects the whole tree in it. */
export async function expectWholeCategoryTree(
  element: ReactElement,
  label: string,
) {
  // jsdom lacks the pointer APIs the dropdown uses.
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.releasePointerCapture = () => undefined;
  Element.prototype.scrollIntoView = () => undefined;
  vi.spyOn(apiClient, "get").mockImplementation(
    (url) =>
      Promise.resolve(
        url === API.categories.list ? categoryTreeFixture : [],
      ) as never,
  );
  vi.spyOn(apiClient, "getWithResponse").mockResolvedValue({
    success: true,
    data: [],
    meta: { pagination: {} },
  } as never);
  render(
    <QueryClientProvider client={new QueryClient()}>
      {element}
    </QueryClientProvider>,
  );
  const user = userEvent.setup();
  const folded = screen.queryByRole("button", { name: /^Filters/ });
  if (folded?.getAttribute("aria-expanded") === "false") {
    await user.click(folded);
  }
  await user.click(screen.getByRole("combobox", { name: label }));
  for (const name of ["Electronics", "Audio", "Speakers"]) {
    expect(await screen.findByRole("option", { name })).toBeInTheDocument();
  }
}
