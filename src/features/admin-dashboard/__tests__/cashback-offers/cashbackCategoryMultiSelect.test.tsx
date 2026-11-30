import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { categoriesApi } from "@/features/categories";
import { productsApi } from "@/features/products";
import { LABELS } from "@/shared/constants/labels";
import { CashbackCategoryMultiSelect } from "../../components/cashback-offers/CashbackCategoryMultiSelect.component";
import { OfferPaymentMethodsField } from "../../components/cashback-offers/CashbackOfferControlledFields.component";
import type { CashbackOfferFormValues } from "../../schemas/cashback-offers/cashbackOfferForm.schema";

function renderWithQuery(ui: ReactNode) {
  return render(
    <QueryClientProvider
      client={
        new QueryClient({ defaultOptions: { queries: { retry: false } } })
      }
    >
      {ui}
    </QueryClientProvider>,
  );
}

const categoryTree = [
  {
    id: "home",
    name: "Home",
    slug: "home",
    parentId: null,
    children: [
      {
        id: "kitchen",
        name: "Kitchen",
        slug: "kitchen",
        parentId: "home",
        children: [
          {
            id: "pans",
            name: "Pans",
            slug: "pans",
            parentId: "kitchen",
            imageUrl: "/images/pans.jpg",
          },
        ],
      },
    ],
  },
];

const category = (id: string, name: string, depth: number) => ({
  id,
  name,
  depth,
  imageUrl: `/images/${id}.jpg`,
  path: null,
  gstPercentage: 18,
  priceBandThreshold: null,
  gstPercentageAbove: null,
});

beforeEach(() => {
  vi.spyOn(categoriesApi, "list").mockResolvedValue(categoryTree);
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Cashback category picker", () => {
  it("shows all three levels in order with category thumbnails and keeps existing selections", async () => {
    vi.spyOn(productsApi, "categoryPicker").mockResolvedValue({
      items: [
        category("home", "Home", 0),
        category("kitchen", "Kitchen", 1),
        category("pans", "Pans", 2),
      ],
      page: 1,
      limit: 20,
      totalPages: 1,
      total: 3,
    });
    const onChange = vi.fn();
    renderWithQuery(
      <CashbackCategoryMultiSelect value={["pans"]} onChange={onChange} />,
    );

    const checkboxes = await screen.findAllByRole("checkbox");
    expect(checkboxes).toHaveLength(3);
    expect(checkboxes[0]).toHaveAccessibleName("Home");
    expect(checkboxes[1]).toHaveAccessibleName("Kitchen");
    expect(checkboxes[2]).toHaveAccessibleName("Pans");
    expect(checkboxes[2]).toBeChecked();

    const rows = checkboxes.map((checkbox) => checkbox.closest("label")!);
    expect(
      rows.map(
        (row) => row.querySelectorAll('span[aria-hidden="true"]').length,
      ),
    ).toEqual([0, 1, 2]);
    expect(
      within(screen.getByRole("group"))
        .getAllByAltText("")
        .map((img) => img.getAttribute("src")),
    ).toEqual(
      ["home", "kitchen", "pans"].map((id) =>
        expect.stringContaining(encodeURIComponent(`/images/${id}.jpg`)),
      ),
    );

    await userEvent.click(checkboxes[1]);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(["pans", "kitchen"]);
  });

  it("shows saved categories before their picker page loads and lets the admin remove them", async () => {
    vi.spyOn(productsApi, "categoryPicker").mockResolvedValue({
      items: [category("home", "Home", 0)],
      page: 1,
      limit: 20,
      totalPages: 2,
      total: 21,
    });
    const onChange = vi.fn();
    renderWithQuery(
      <CashbackCategoryMultiSelect
        value={["pans", "missing-category"]}
        onChange={onChange}
      />,
    );

    const included = await screen.findByRole("list", {
      name: LABELS.cashbackOfferIncludedCategories,
    });
    expect(within(included).getByText("Pans")).toBeVisible();
    expect(within(included).getByText("Home › Kitchen")).toBeVisible();
    expect(
      within(included).getByText(LABELS.cashbackOfferUnavailableCategory),
    ).toBeVisible();
    expect(
      screen.queryByRole("checkbox", { name: "Pans" }),
    ).not.toBeInTheDocument();

    await userEvent.click(
      within(included).getByRole("button", {
        name: "Remove Home › Kitchen › Pans",
      }),
    );
    expect(onChange).toHaveBeenCalledExactlyOnceWith(["missing-category"]);
  });

  it("shows the ancestor breadcrumb when searching for a nested category", async () => {
    const picker = vi.spyOn(productsApi, "categoryPicker").mockResolvedValue({
      items: [category("home", "Home", 0)],
      page: 1,
      limit: 20,
      totalPages: 1,
      total: 1,
    });
    renderWithQuery(
      <CashbackCategoryMultiSelect value={[]} onChange={vi.fn()} />,
    );
    expect(screen.getByText(LABELS.cashbackOfferAllCategories)).toBeVisible();
    await screen.findByRole("checkbox", { name: "Home" });
    picker.mockResolvedValue({
      items: [{ ...category("pans", "Pans", 0), path: "Home › Kitchen" }],
      page: 1,
      limit: 20,
      totalPages: 1,
      total: 1,
    });

    await userEvent.type(
      screen.getByRole("textbox", {
        name: LABELS.searchCategories,
      }),
      "pans",
    );

    expect(
      await screen.findByRole("checkbox", {
        name: "Home › Kitchen › Pans",
      }),
    ).toBeVisible();
    expect(screen.getByText("Home › Kitchen")).toBeVisible();
    expect(picker).toHaveBeenLastCalledWith(
      expect.objectContaining({
        page: 1,
        search: "pans",
      }),
    );
  });
});

function PaymentFields() {
  const form = useForm<CashbackOfferFormValues>({
    defaultValues: { paymentMethods: ["COD"] },
  });
  return <OfferPaymentMethodsField form={form} />;
}

it("makes the saved payment method visible and explains the scope when cleared", async () => {
  render(<PaymentFields />);
  const cod = screen.getByRole("checkbox", {
    name: LABELS.cashbackOfferPayCod,
  });
  expect(cod).toBeChecked();
  expect(
    screen.getByRole("checkbox", { name: LABELS.cashbackOfferPayOnline }),
  ).not.toBeChecked();
  expect(
    screen.queryByText(LABELS.cashbackOfferAllPayments),
  ).not.toBeInTheDocument();

  await userEvent.click(cod);
  expect(screen.getByText(LABELS.cashbackOfferAllPayments)).toBeVisible();
});
