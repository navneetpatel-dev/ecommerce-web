import { screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { pageFetcher, setup } from "./vendorCategoryPicker.fixture";
vi.mock("@/features/products", () => ({
  productsApi: { categoryPicker: vi.fn() },
}));
vi.mock("@/shared/components/media/MediaImage.component", () => ({
  MediaImage: () => null,
}));
describe("vendor category browser", () => {
  it("paginates on the server and keeps selections when changing pages and levels", async () => {
    const { user, fetchPage } = setup();
    await user.click(await screen.findByRole("checkbox", { name: "Home" }));
    await user.click(
      screen.getByRole("button", { name: "Next category page" }),
    );
    await user.click(await screen.findByRole("checkbox", { name: "Toys" }));
    const selected = screen.getByRole("region", {
      name: "Selected selling categories",
    });
    expect(within(selected).getByText("Home")).toBeInTheDocument();
    expect(within(selected).getByText("Toys")).toBeInTheDocument();
    expect(fetchPage).toHaveBeenCalledWith(
      expect.objectContaining({ parentId: "root", page: 2, limit: 6 }),
    );
    await user.click(
      screen.getByRole("button", { name: "Previous category page" }),
    );
    expect(await screen.findByRole("checkbox", { name: "Home" })).toBeChecked();
    await user.click(
      screen.getByRole("button", { name: "Browse subcategories of Home" }),
    );
    await user.click(
      await screen.findByRole("checkbox", { name: "Cookware Home" }),
    );
    expect(screen.getByText("3 selected")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Remove Toys" }));
    expect(screen.getByText("2 selected")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "All categories" }));
    expect(await screen.findByRole("checkbox", { name: "Home" })).toBeChecked();
  });
  it("navigates beyond three levels and returns through breadcrumbs without selecting parents", async () => {
    const { user } = setup();
    await user.click(
      await screen.findByRole("button", {
        name: "Browse subcategories of Home",
      }),
    );
    await user.click(
      await screen.findByRole("button", {
        name: "Browse subcategories of Cookware",
      }),
    );
    await user.click(
      await screen.findByRole("button", {
        name: "Browse subcategories of Pans",
      }),
    );
    await user.click(
      await screen.findByRole("button", {
        name: "Browse subcategories of Steel pans",
      }),
    );
    await user.click(
      await screen.findByRole("checkbox", {
        name: "Small steel pans Home › Cookware › Pans › Steel pans",
      }),
    );
    expect(screen.getByText("1 selected")).toBeInTheDocument();
    await user.click(
      within(
        screen.getByRole("navigation", { name: "Category hierarchy" }),
      ).getByRole("button", { name: "Home" }),
    );
    expect(
      await screen.findByRole("checkbox", { name: "Cookware Home" }),
    ).not.toBeChecked();
    expect(
      screen.getByRole("button", { name: "Remove Small steel pans" }),
    ).toBeInTheDocument();
  });
  it("searches all levels, preserves selection after clearing, and explains empty results", async () => {
    const { user, fetchPage } = setup();
    const input = screen.getByRole("textbox", {
      name: "Search all selling categories",
    });
    await user.type(input, "Small steel");
    await user.click(
      await screen.findByRole("checkbox", {
        name: "Small steel pans Home › Cookware › Pans › Steel pans",
      }),
    );
    expect(fetchPage).toHaveBeenCalledWith(
      expect.objectContaining({
        search: "Small steel",
        parentId: undefined,
        page: 1,
      }),
    );
    await user.click(
      screen.getByRole("button", { name: "Clear category search" }),
    );
    expect(
      await screen.findByRole("checkbox", { name: "Home" }),
    ).not.toBeChecked();
    expect(
      screen.getByRole("button", { name: "Remove Small steel pans" }),
    ).toBeInTheDocument();
    await user.type(input, "no-such-category");
    expect(
      await screen.findByText("No matching categories. Try another name."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Next category page" }),
    ).toBeDisabled();
  });
  it("resolves preselected categories independently of the current page", async () => {
    setup(pageFetcher(), ["small"]);
    expect(
      await screen.findByRole("button", { name: "Remove Small steel pans" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Home › Cookware › Pans › Steel pans"),
    ).toBeInTheDocument();
  });
  it("offers retry when loading fails without treating the failure as an empty catalog", async () => {
    const fetchPage = vi
      .mocked(pageFetcher())
      .mockRejectedValueOnce(new Error("Network unavailable"));
    const { user } = setup(fetchPage);
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(
      screen.queryByText("No active categories in this level."),
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Try again" }));
    await waitFor(() =>
      expect(
        screen.getByRole("checkbox", { name: "Home" }),
      ).toBeInTheDocument(),
    );
  });
});
