import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  useAdminDataList,
  type AdminListLoadFn,
} from "../useAdminDataList.hook";

describe("useAdminDataList", () => {
  it("aborts a superseded request and keeps the newer results", async () => {
    let signal: AbortSignal | undefined;
    let finish: (rows: unknown) => void = () => undefined;
    const first: AdminListLoadFn = (params) => {
      signal = params.signal;
      return new Promise((resolve) => {
        finish = resolve;
      });
    };
    const second: AdminListLoadFn = async () => [{ id: "new" }];
    const { result, rerender } = renderHook(
      ({ load }: { load: AdminListLoadFn }) => useAdminDataList(load),
      { initialProps: { load: first } },
    );
    await waitFor(() => expect(signal).toBeDefined());
    rerender({ load: second });
    expect(signal?.aborted).toBe(true);
    await waitFor(() => expect(result.current.rows).toEqual([{ id: "new" }]));
    await act(async () => finish([{ id: "old" }]));
    expect(result.current.rows).toEqual([{ id: "new" }]);
  });
});
