import { describe, expect, it } from "vitest";
import { activityFactLabel, activityFactText } from "../formatActivityFact";

describe("activity facts", () => {
  it("formats by kind and names what it does not know", () => {
    expect(
      activityFactText({ key: "orderTotal", value: 1250, kind: "money" }),
    ).toBe("₹1,250.00");
    expect(
      activityFactText({ key: "couponPercent", value: 10, kind: "text" }),
    ).toBe("10%");
    expect(
      activityFactText({ key: "paymentMethod", value: "COD", kind: "text" }),
    ).toBe("Cash on Delivery");
    expect(activityFactLabel("balanceAfter")).toBe("Balance after");
    expect(activityFactLabel("somethingNew")).not.toBe("");
  });
});
