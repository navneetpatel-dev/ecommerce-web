import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { PromoBanner } from "@/shared/api/types";
import { homepageAdminApi } from "../../../../api/promo-banners/homepage.api";
import { AdminPromoBannersPage } from "../AdminPromoBannersPage.page";

vi.mock("@/shared/components/system/RequirePermission.component", () => ({
  RequirePermission: ({ children }: { children: ReactNode }) => children,
}));

vi.mock("../../../../api/promo-banners/homepage.api", () => ({
  homepageAdminApi: {
    listBanners: vi.fn(),
    updateBanner: vi.fn(),
  },
}));

const banner: PromoBanner = {
  id: "banner-1",
  title: "Home makeover days",
  imageUrl: "",
  linkType: "URL",
  linkTargetId: null,
  linkUrl: "/products",
  startDate: null,
  endDate: null,
  status: "ARCHIVED",
  priority: 10,
};

const listBanners = vi.mocked(homepageAdminApi.listBanners);
const updateBanner = vi.mocked(homepageAdminApi.updateBanner);

function renderBannersPage() {
  const user = userEvent.setup();
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AdminPromoBannersPage />
    </QueryClientProvider>,
  );
  return user;
}

async function openActivation(user: ReturnType<typeof userEvent.setup>) {
  const triggers = await screen.findAllByRole("button", {
    name: "More actions",
  });
  await user.click(triggers[0]);
  await user.click(await screen.findByRole("button", { name: "Activate" }));
  return screen.findByRole("dialog", { name: "Activate this banner?" });
}

function paged(items: PromoBanner[]) {
  return {
    items,
    page: 1,
    limit: 20,
    total: items.length,
    totalPages: 1,
  };
}

describe("Promo banner activation", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    listBanners.mockResolvedValue(paged([banner]));
  });

  it("updates the selected banner only after confirmation", async () => {
    const activeBanner = { ...banner, status: "ACTIVE" } as const;
    updateBanner.mockResolvedValue(activeBanner);

    const user = renderBannersPage();
    const dialog = await openActivation(user);
    expect(dialog).toHaveTextContent(banner.title);
    expect(updateBanner).not.toHaveBeenCalled();

    await user.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    expect(updateBanner).not.toHaveBeenCalled();

    const reopenedDialog = await openActivation(user);
    listBanners.mockResolvedValue(paged([activeBanner]));
    await user.click(
      within(reopenedDialog).getByRole("button", { name: "Activate" }),
    );

    expect(updateBanner).toHaveBeenCalledExactlyOnceWith(banner.id, {
      status: "ACTIVE",
    });
    expect((await screen.findAllByText(/^active$/i))[0]).toBeVisible();
    expect(reopenedDialog).not.toBeInTheDocument();
  });

  it("shows activation errors in the confirmation and allows retry", async () => {
    const activeBanner = { ...banner, status: "ACTIVE" } as const;
    updateBanner.mockRejectedValueOnce(new Error("Request failed"));
    updateBanner.mockResolvedValueOnce(activeBanner);

    const user = renderBannersPage();
    const dialog = await openActivation(user);
    const confirm = within(dialog).getByRole("button", { name: "Activate" });
    await user.click(confirm);

    expect(await within(dialog).findByRole("alert")).toBeVisible();
    expect(listBanners).toHaveBeenCalledTimes(1);

    listBanners.mockResolvedValue(paged([activeBanner]));
    await user.click(confirm);
    expect((await screen.findAllByText(/^active$/i))[0]).toBeVisible();
    expect(dialog).not.toBeInTheDocument();
  });
});
