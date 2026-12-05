import { describe, expect, it } from "vitest";
import { z } from "zod";
import {
  newPassword,
  optionalGstin,
  optionalPincode,
  accountEmail,
} from "../creationFields.schema";
import { bankAccountFields } from "../bankAccount.schema";
describe("creation boundary parity", () => {
  it.each([
    ["Aa1!" + "a".repeat(68), true],
    ["Aa1!" + "a".repeat(69), false],
    ["Aa1!" + "😀".repeat(17), true],
    ["Aa1!" + "😀".repeat(18), false],
    ["Aa1!" + "é".repeat(34), true],
    ["Aa1!" + "é".repeat(35), false],
  ])("validates UTF-8 password boundaries", (password, valid) =>
    expect(newPassword.safeParse(password).success).toBe(valid),
  );
  it("preserves password whitespace", () =>
    expect(newPassword.parse("  ChosenPass1!  ")).toBe("  ChosenPass1!  "));
  it("normalizes GSTIN while validating optional PIN and email bounds", () => {
    expect(optionalGstin.parse(" 27abcde1234f1z5 ")).toBe("27ABCDE1234F1Z5");
    expect(optionalPincode.safeParse("000000").success).toBe(false);
    expect(optionalPincode.safeParse("400001").success).toBe(true);
    expect(
      accountEmail.safeParse(
        "a".repeat(64) +
          "@" +
          "b".repeat(63) +
          "." +
          "c".repeat(63) +
          "." +
          "d".repeat(63),
      ).success,
    ).toBe(false);
  });
  it("preserves account zeros and normalizes IFSC", () => {
    const result = z.object(bankAccountFields).parse({
      bankName: "Fixture Bank",
      accountHolderName: "Fixture",
      accountNumber: "000123456",
      ifscCode: "hdfc0001234",
    });
    expect(result.accountNumber).toBe("000123456");
    expect(result.ifscCode).toBe("HDFC0001234");
  });
});
