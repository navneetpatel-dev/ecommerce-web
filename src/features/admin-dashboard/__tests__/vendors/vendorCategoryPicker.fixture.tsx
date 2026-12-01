import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { VendorCategoryPicker } from "@/features/vendors";
import type { CategoryFetcher } from "@/features/vendors";
import type { CategoryPickerItem } from "@/features/products";
const make = (
  id: string,
  name: string,
  parent?: CategoryPickerItem,
): CategoryPickerItem => ({
  id,
  name,
  imageUrl: `/images/${id}.webp`,
  path: parent ? [parent.path, parent.name].filter(Boolean).join(" › ") : null,
  ancestors: parent
    ? [...(parent.ancestors ?? []), { id: parent.id, name: parent.name }]
    : [],
  parentId: parent?.id ?? null,
  depth: (parent?.depth ?? -1) + 1,
  childCount: 0,
  gstPercentage: 18,
  priceBandThreshold: null,
  gstPercentageAbove: null,
});
const home = { ...make("home", "Home"), childCount: 1 };
const cookware = { ...make("cook", "Cookware", home), childCount: 1 };
const pans = { ...make("pans", "Pans", cookware), childCount: 1 };
const steel = { ...make("steel", "Steel pans", pans), childCount: 1 };
const small = make("small", "Small steel pans", steel);
const roots = [
  home,
  ...["Beauty", "Books", "Fashion", "Food", "Sports", "Toys", "Jewelry"].map(
    (name) => make(name.toLowerCase(), name),
  ),
];
const all = [...roots, cookware, pans, steel, small];
export function pageFetcher(): CategoryFetcher {
  return vi.fn(async ({ page, limit, parentId, search, id }) => {
    const rows = all.filter((item) =>
      id
        ? item.id === id
        : search
          ? item.name.toLowerCase().includes(search.toLowerCase())
          : item.parentId === (parentId === "root" ? null : parentId),
    );
    return {
      items: rows.slice((page - 1) * limit, page * limit),
      page,
      limit,
      total: rows.length,
      totalPages: Math.ceil(rows.length / limit),
    };
  });
}
function useSelection(initial: string[]) {
  const [ids, setIds] = useState(initial);
  const change = (id: string, checked: boolean) =>
    setIds((previous) =>
      checked ? [...previous, id] : previous.filter((value) => value !== id),
    );
  return { ids, change };
}
function Harness({
  fetchPage,
  initial = [],
}: {
  fetchPage: CategoryFetcher;
  initial?: string[];
}) {
  const selection = useSelection(initial);
  return (
    <VendorCategoryPicker
      selectedIds={selection.ids}
      onChange={selection.change}
      fetchPage={fetchPage}
    />
  );
}
export function setup(fetchPage = pageFetcher(), initial: string[] = []) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  render(
    <QueryClientProvider client={client}>
      <Harness fetchPage={fetchPage} initial={initial} />
    </QueryClientProvider>,
  );
  return { user: userEvent.setup(), fetchPage };
}
