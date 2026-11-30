import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createCashbackOfferFormSchema,
  cashbackOfferToFormValues,
  toCashbackOfferInput,
} from "../cashbackOfferForm.schema";

describe("cashback offer form", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    // It is already 11 Nov in India, though UTC is still on 10 Nov.
    vi.setSystemTime(new Date("2026-11-10T19:00:00.000Z"));
  });

  afterEach(() => vi.useRealTimers());
  it("round-trips a stored offer, with no cap and no end as null", () => {
    const values = cashbackOfferToFormValues({
      id: "o1",
      name: "5% back",
      percent: 5,
      maxCashback: null,
      minOrderValue: 999,
      categoryIds: ["c1"],
      paymentMethods: ["RAZORPAY"],
      startsAt: "2026-11-01T00:00:00.000Z",
      endsAt: null,
      isActive: true,
      state: "LIVE",
    });
    expect(values.maxCashback).toBeUndefined();
    expect(values.endsAt).toBe("");
    expect(toCashbackOfferInput(values)).toEqual({
      name: "5% back",
      percent: 5,
      maxCashback: null,
      minOrderValue: 999,
      categoryIds: ["c1"],
      paymentMethods: ["RAZORPAY"],
      startsAt: "2026-11-01T00:00:00.000Z",
      endsAt: null,
      isActive: true,
    });
  });

  it("rejects an end before the start and a percent over 100", () => {
    const base = cashbackOfferToFormValues(null);
    const schema = createCashbackOfferFormSchema();
    const early = schema.safeParse({
      ...base,
      name: "Weekend offer",
      startsAt: "2026-11-11T00:00:00.000Z",
      endsAt: "2026-11-09T00:00:00.000Z",
    });
    expect(early.success).toBe(false);
    expect(early.error?.issues[0]?.path).toEqual(["endsAt"]);
    const big = schema.safeParse({
      ...base,
      name: "Too much",
      percent: 150,
    });
    expect(big.success).toBe(false);
  });

  it("rejects a backdated start but permits India midnight and an unchanged saved start", () => {
    const form = { ...cashbackOfferToFormValues(null), name: "Weekend offer" };
    const oldStart = "2026-11-10T18:29:59.999Z";
    const old = { ...form, startsAt: oldStart };
    const schema = createCashbackOfferFormSchema();
    expect(schema.safeParse(old).error?.issues[0]).toMatchObject({
      path: ["startsAt"],
      message: "The start date must be today or later (India time)",
    });
    expect(
      schema.safeParse({
        ...form,
        startsAt: "2026-11-10T18:30:00.000Z",
      }).success,
    ).toBe(true);
    expect(createCashbackOfferFormSchema(oldStart).safeParse(old).success).toBe(
      true,
    );
  });

  it("shows a message for an invalid timestamp on its field", () => {
    const form = { ...cashbackOfferToFormValues(null), name: "Weekend offer" };
    const result = createCashbackOfferFormSchema().safeParse({
      ...form,
      startsAt: "2026-11-31T18:00:00Z",
      endsAt: "invalid",
    });
    expect(result.error?.issues).toEqual([
      expect.objectContaining({
        path: ["startsAt"],
        message: "Choose a valid start date and time",
      }),
      expect.objectContaining({
        path: ["endsAt"],
        message: "Choose a valid end date and time",
      }),
    ]);
  });
});
