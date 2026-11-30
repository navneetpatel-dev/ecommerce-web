import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RecordDetailListView } from "../RecordDetailListView.component";

vi.mock("@/shared/api/recordRelations.api", () => ({
  canResolveRecordRelation: () => true,
  recordRelationsApi: {
    categories: async () => new Map(),
    resolve: async () => null,
  },
}));

describe("RecordDetailListView", () => {
  it("keeps unavailable category identifiers copyable without displaying them", async () => {
    const id = "03b75f36-b53b-4169-a812-69194e8c83c7";
    render(
      <QueryClientProvider client={new QueryClient()}>
        <RecordDetailListView fieldKey="categoryIds" items={[id]} />
      </QueryClientProvider>,
    );

    expect(await screen.findByText("Unavailable category")).toBeInTheDocument();
    expect(screen.queryByText(id)).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Copy Unavailable category ID" }),
    ).toBeInTheDocument();
  });

  it("groups permissionKeys by resource with action badges and copy-all", () => {
    render(
      <RecordDetailListView
        fieldKey="permissionKeys"
        items={["product.manage", "product.approve", "analytics.view"]}
      />,
    );

    expect(screen.getByText("Product")).toBeInTheDocument();
    expect(screen.getByText("Analytics")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "manage" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "approve" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "view" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Copy all Permission Keys" }),
    ).toBeInTheDocument();
  });
});
