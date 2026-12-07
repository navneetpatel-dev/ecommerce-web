import { describe, expect, it } from "vitest";
import { describeActivity } from "../describeActivity";
import type { ActivityEntry } from "../../../types/controls/adminControls.types";

const entry = (over: Partial<ActivityEntry>): ActivityEntry => ({
  id: "1",
  action: "USER_STATUS_UPDATED",
  entityType: "User",
  entityId: "u1",
  metadata: null,
  createdAt: "2026-12-01T10:00:00Z",
  actorName: "Admin",
  ...over,
});

describe("describeActivity", () => {
  it("shows what changed from the before and after the API records", () => {
    const view = describeActivity(
      entry({
        metadata: {
          before: { status: "ACTIVE" },
          after: { status: "BLOCKED" },
          reason: "Repeated chargebacks",
        },
      }),
    );
    expect(view.title).toBe("Account status changed");
    expect(view.detail).toContain("status: ACTIVE → BLOCKED");
    expect(view.detail).toContain("Repeated chargebacks");
  });

  it("shows a missing before as a dash", () => {
    const view = describeActivity(
      entry({
        action: "ADDRESS_EDITED_BY_ADMIN",
        metadata: { before: {}, after: { city: "Pune" } },
      }),
    );
    expect(view.detail).toContain("city: — → Pune");
  });

  it("names the new actions and still reads for unknown ones", () => {
    expect(describeActivity(entry({ action: "USER_RESTRICTED" })).title).toBe(
      "Account restricted",
    );
    expect(
      describeActivity(entry({ action: "VENDOR_BANK_CHANGE_APPROVED" })).title,
    ).toBe("New bank account approved");
    expect(
      describeActivity(entry({ action: "SOMETHING_NEW_HAPPENED" })).title,
    ).toBe("Something new happened");
  });

  it("marks automatic changes and support sessions", () => {
    expect(
      describeActivity(entry({ metadata: { automatic: true } })).automatic,
    ).toBe(true);
    expect(
      describeActivity(entry({ metadata: { impersonatedBy: "a1" } })).support,
    ).toBe(true);
  });
});
