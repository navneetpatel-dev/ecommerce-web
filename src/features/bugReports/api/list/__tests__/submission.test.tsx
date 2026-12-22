import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useToastStore } from "@/shared/stores/notifications/toast.store";
import { LABELS } from "@/shared/constants/labels";
import { useCreateBugReport } from "../bugReports.list.queries";
import { bugReportsApi } from "../bugReports.api";

it("announces a successful report once and never on a failed submission", async () => {
  const client = new QueryClient();
  const create = vi
    .spyOn(bugReportsApi, "create")
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValueOnce({ id: "saved" } as Awaited<
      ReturnType<typeof bugReportsApi.create>
    >);
  const { result, unmount } = renderHook(() => useCreateBugReport(), {
    wrapper: ({ children }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });
  const input = {
    body: {
      title: "QA feedback",
      description: "Check what happens after a retry.",
    },
  };
  try {
    await act(async () => {
      await expect(result.current.mutateAsync(input)).rejects.toThrow(
        "offline",
      );
    });
    expect(useToastStore.getState().toasts).toHaveLength(0);
    await act(async () => {
      await result.current.mutateAsync(input);
    });
    expect(useToastStore.getState().toasts).toEqual([
      expect.objectContaining({
        kind: "success",
        message: LABELS.bugCreatedSuccess,
      }),
    ]);
  } finally {
    unmount();
    create.mockRestore();
    client.clear();
    useToastStore.setState({ toasts: [] });
  }
});
