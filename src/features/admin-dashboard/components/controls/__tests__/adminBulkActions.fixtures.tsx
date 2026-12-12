import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, vi } from "vitest";
import { adminBulkApi } from "../../../api/controls/adminControls.api";
import { AdminDataPage } from "../../../pages/shared/AdminDataPage.page";
import type { AdminEntityKind } from "../../../types/controls/adminControls.types";
import type { AdminListBulkActions } from "../../../types/shared/adminListPage.types";
import { AdminBulkActions } from "../AdminBulkActions.component";

vi.mock("../../../api/controls/adminControls.api", () => ({
  adminBulkApi: { run: vi.fn() },
}));
vi.mock("@/shared/components/system/RequirePermission.component", () => ({
  RequirePermission: ({ children }: { children: React.ReactNode }) => children,
}));

export const run = vi.mocked(adminBulkApi.run);
export const first = {
  id: "first",
  name: "First customer",
  businessName: "First store",
};
export const second = {
  id: "second",
  name: "Second customer",
  businessName: "Second store",
};
export const other = {
  id: "other",
  name: "Other customer",
  businessName: "Other store",
};
export const page = (items: object[], current = 1) => ({
  items,
  page: current,
  total: 23,
  totalPages: 2,
});

export function adminList(
  kind: AdminEntityKind,
  load: ({ page }: { page: number }) => Promise<unknown>,
) {
  const bulkActions: AdminListBulkActions = (
    ids,
    deselectAll,
    rows,
    onDone,
  ) => <AdminBulkActions {...{ kind, ids, deselectAll, rows, onDone }} />;
  return (
    <AdminDataPage
      title={kind === "user" ? "Users" : "Vendors"}
      permission={kind === "user" ? "user.manage" : "vendor.manage"}
      load={load}
      columnKeys={[kind === "user" ? "name" : "businessName"]}
      selectable
      bulkActions={bulkActions}
    />
  );
}

export async function openAction(
  actor: ReturnType<typeof userEvent.setup>,
  name: string,
) {
  const bar = within(screen.getByRole("region", { name: "Bulk actions" }));
  await actor.click(bar.getByRole("button", { name }));
  return within(await screen.findByRole("dialog"));
}

beforeEach(() => {
  run
    .mockReset()
    .mockImplementation(async (_, ids) => ids.map((id) => ({ id, ok: true })));
  HTMLElement.prototype.hasPointerCapture = vi.fn().mockReturnValue(false);
  HTMLElement.prototype.setPointerCapture = vi.fn();
  HTMLElement.prototype.releasePointerCapture = vi.fn();
  HTMLElement.prototype.scrollIntoView = vi.fn();
});
