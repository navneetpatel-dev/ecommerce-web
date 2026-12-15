import { describe, expect, it } from "vitest";
import type { CurrentUser } from "@/shared/api/types";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { useExportJobsStore } from "../exportJobs.store";

describe("useExportJobsStore", () => {
  it("keeps jobs through token rotation and clears them when the account changes", () => {
    const seller = { id: "seller" } as CurrentUser;
    const customer = { id: "customer" } as CurrentUser;
    const auth = useAuthStore.getState();
    auth.setSession("seller-token", seller);
    useExportJobsStore.getState().trackJob("seller-job", "Seller report");

    auth.setSession("rotated-token", seller);
    expect(useExportJobsStore.getState().jobs).toHaveLength(1);

    auth.setSession("customer-token", customer);
    expect(useExportJobsStore.getState().jobs).toEqual([]);

    useExportJobsStore.getState().trackJob("customer-job", "Customer report");
    auth.clearSession();
    expect(useExportJobsStore.getState().jobs).toEqual([]);
  });

  it("tracks, updates, and dismisses jobs", () => {
    useExportJobsStore.setState({ jobs: [] });
    useExportJobsStore.getState().trackJob("a", "one");
    useExportJobsStore
      .getState()
      .updateJob("a", { status: "PROCESSING", progressPercent: 40 });
    expect(useExportJobsStore.getState().jobs[0]).toMatchObject({
      jobId: "a",
      status: "PROCESSING",
      progressPercent: 40,
    });
    useExportJobsStore.getState().dismissJob("a");
    expect(useExportJobsStore.getState().jobs).toEqual([]);
  });

  it("caps at 25 jobs and drops the oldest when a 26th is tracked", () => {
    useExportJobsStore.setState({ jobs: [] });
    for (let i = 0; i < 25; i += 1) {
      useExportJobsStore.getState().trackJob(`job-${i}`, `label-${i}`);
    }
    useExportJobsStore.getState().trackJob("job-25", "newest");
    const ids = useExportJobsStore.getState().jobs.map((j) => j.jobId);
    expect(ids).toHaveLength(25);
    expect(ids[0]).toBe("job-25");
    expect(ids).not.toContain("job-0");
    expect(ids).toContain("job-1");
  });

  it("re-tracking an existing jobId moves it to the front without duplicating", () => {
    useExportJobsStore.setState({ jobs: [] });
    useExportJobsStore.getState().trackJob("a", "one");
    useExportJobsStore.getState().trackJob("b", "two");
    useExportJobsStore.getState().trackJob("a", "one-again", {
      status: "PROCESSING",
      progressPercent: 10,
    });
    const jobs = useExportJobsStore.getState().jobs;
    expect(jobs).toHaveLength(2);
    expect(jobs[0]?.jobId).toBe("a");
    expect(jobs[0]?.progressPercent).toBe(10);
  });
});
