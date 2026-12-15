import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { CurrentUser } from "@/shared/api/types";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { downloadTable } from "@/shared/utils/data-table/downloadTable";
import {
  customerNumberedExport,
  useCustomerListExport,
} from "../useCustomerListExport.hook";

vi.mock("@/shared/utils/data-table/downloadTable", () => ({
  downloadTable: vi.fn(),
}));

const columns = [{ id: "id", header: "ID" }];

function signIn(id: string, role: CurrentUser["role"] = "CUSTOMER") {
  useAuthStore.getState().setSession("token", { id, role } as CurrentUser);
}

beforeEach(() => {
  vi.clearAllMocks();
  signIn("customer-a");
});

afterEach(() => useAuthStore.getState().clearSession());

it("downloads every page once, using the selected format", async () => {
  const fetchPage = vi.fn(async (page: number) => ({
    items: page === 1 ? [{ id: "one" }] : [{ id: "one" }, { id: "two" }],
    total: 2,
    page,
    limit: 1,
    totalPages: 2,
  }));
  const { result } = renderHook(() =>
    useCustomerListExport(columns, "mine", customerNumberedExport(fetchPage)),
  );

  await act(async () => result.current.onExport("excel"));

  expect(fetchPage.mock.calls).toEqual([[1], [2]]);
  expect(downloadTable).toHaveBeenCalledWith(
    "excel",
    columns,
    [{ id: "one" }, { id: "two" }],
    "mine",
  );
});

it("drops a response from an account that signed out or switched", async () => {
  const fetchPage = vi.fn(async () => {
    signIn("customer-b");
    return { items: [{ id: "customer-a-record" }], nextCursor: "another" };
  });
  const { result } = renderHook(() =>
    useCustomerListExport(columns, "mine", fetchPage),
  );

  await act(async () => result.current.onExport("pdf"));

  expect(fetchPage).toHaveBeenCalledTimes(1);
  expect(downloadTable).not.toHaveBeenCalled();
});

it("does not request customer export pages from a staff session", async () => {
  signIn("staff", "SUPER_ADMIN");
  const fetchPage = vi.fn();
  const { result } = renderHook(() =>
    useCustomerListExport(columns, "mine", fetchPage),
  );

  await act(async () => result.current.onExport("excel"));

  expect(result.current.allowed).toBe(false);
  expect(fetchPage).not.toHaveBeenCalled();
});
