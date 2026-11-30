import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { useScheduledReportsCatalog } from "../../hooks/settings/useScheduledReportsCatalog.hook";

afterEach(() => vi.restoreAllMocks());

describe("the scheduled report settings", () => {
  it("name each report as the server does", async () => {
    vi.spyOn(apiClient, "get").mockResolvedValue([
      {
        type: "vendor-summary",
        labelKey: "reportVendorSummary",
        label: "Vendor summary",
        audience: "admin_ops",
        financial: false,
        vendorScoped: false,
        columns: [],
      },
    ] as never);
    const { result } = renderHook(() => useScheduledReportsCatalog());
    await waitFor(() => expect(result.current).toHaveLength(1));
    expect(result.current[0]!.label).toBe("Vendor summary");
  });
});
