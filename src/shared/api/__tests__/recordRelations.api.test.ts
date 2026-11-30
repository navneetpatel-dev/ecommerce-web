import { describe, expect, it, vi, beforeEach } from "vitest";
import { apiClient } from "../client/client";
import { recordRelationsApi } from "../recordRelations.api";
vi.mock("../client/client", () => ({ apiClient: { get: vi.fn() } }));
beforeEach(() => {
  vi.mocked(apiClient.get).mockReset();
});

describe("related record resolution", () => {
  it("builds the full path for choices deeper than the public category tree", async () => {
    vi.mocked(apiClient.get).mockImplementation(async (path) => {
      if (path === "/api/categories/deep")
        return {
          id: "deep",
          name: "Saucepans",
          imageUrl: "/pan.jpg",
          parent: { id: "cookware", name: "Cookware" },
        };
      if (path === "/api/categories/cookware")
        return {
          id: "cookware",
          name: "Cookware",
          parent: { id: "kitchen", name: "Kitchen" },
        };
      if (path === "/api/categories/kitchen")
        return {
          id: "kitchen",
          name: "Kitchen",
          parent: { id: "home", name: "Home" },
        };
      return { id: "home", name: "Home", parent: null };
    });
    expect(await recordRelationsApi.resolve("category", "deep")).toMatchObject({
      name: "Saucepans",
      imageUrl: "/pan.jpg",
      path: "Home › Kitchen › Cookware",
    });
  });
  it("uses the authorized admin route for archived category references", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      id: "archived",
      name: "Archive",
      status: "ARCHIVED",
    });
    expect(
      await recordRelationsApi.resolve("category", "archived", true),
    ).toMatchObject({ name: "Archive" });
    expect(apiClient.get).toHaveBeenCalledWith(
      "/api/categories/admin/archived",
    );
  });
  it("treats inaccessible related records as unavailable without failing the owning record", async () => {
    vi.mocked(apiClient.get).mockRejectedValue(new Error("Forbidden"));
    expect(await recordRelationsApi.resolve("user", "private")).toBeNull();
  });
});
