import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useReportExport } from "../useReportExport.hook";

const mock = vi.hoisted(() => ({
  direct: true,
  exportExcel: vi.fn(),
  exportCsv: vi.fn(),
  exportPdf: vi.fn(),
  start: vi.fn(),
}));

vi.mock("@/shared/config/appConfig", () => ({
  get USE_DIRECT_REPORT_EXPORTS() {
    return mock.direct;
  },
}));
vi.mock("../../../api/table/reportsEngine.api", () => ({
  reportsEngineApi: {
    exportExcel: mock.exportExcel,
    exportCsv: mock.exportCsv,
    exportPdf: mock.exportPdf,
  },
}));
vi.mock("@/shared/hooks/exports/useExportJob.hook", () => ({
  useExportJob: () => ({
    start: mock.start,
    reset: vi.fn(),
    inProgress: false,
  }),
}));

const filters = {
  from: "2026-11-16",
  to: "2026-12-15",
  categoryId: "category-id",
};

describe("useReportExport", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mock.direct = true;
  });

  it.each([
    ["exportExcel", mock.exportExcel],
    ["exportPdf", mock.exportPdf],
  ] as const)(
    "downloads %s directly in development",
    async (method, download) => {
      const { result } = renderHook(() =>
        useReportExport("category-performance", () => filters),
      );

      await act(async () => result.current[method]());

      expect(download).toHaveBeenCalledWith("category-performance", filters);
      expect(mock.start).not.toHaveBeenCalled();
      expect(result.current.exporting).toBe(false);
    },
  );

  it("reports a download failure and enables retry", async () => {
    mock.exportPdf.mockRejectedValueOnce(
      new Error("The report could not be generated"),
    );
    const { result } = renderHook(() =>
      useReportExport("category-performance", () => filters),
    );

    act(() => result.current.exportPdf());

    await waitFor(() =>
      expect(result.current.error).toBe("The report could not be generated"),
    );
    expect(result.current.controlsDisabled).toBe(false);
  });

  it("retains queued exports outside development", async () => {
    mock.direct = false;
    const { result } = renderHook(() =>
      useReportExport("category-performance", () => filters),
    );

    await act(async () => result.current.exportExcel());

    expect(mock.start).toHaveBeenCalledWith(
      "category-performance",
      "xlsx",
      filters,
    );
    expect(mock.exportExcel).not.toHaveBeenCalled();
  });
});
