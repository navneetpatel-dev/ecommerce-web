import type { AdminCreateUserFormValues } from "./adminCreateUser.schema";
export const USER_CREATION_FIELD_LABELS = {
  name: "Full name",
  email: "Email address",
  phone: "Phone",
  password: "Initial password",
  addressLine1: "Address line 1",
  addressLine2: "Address line 2",
  addressCity: "City",
  addressState: "State",
  addressPincode: "Pincode",
};
export function describeUserCreation(
  values: AdminCreateUserFormValues,
): string {
  const action = values.restoreIfDeleted
    ? "Restore and onboard"
    : "Create a customer account for";
  const setup =
    values.onboardingMode === "INVITE"
      ? "A setup invitation will be emailed to this address."
      : "The account will use the initial password and sign-in preferences you selected.";
  return `${action} ${values.name.trim()} (${values.email.trim()})? ${setup}`;
}

export function describeUserCreationFooter(
  mode: "INVITE" | "PASSWORD",
  restore: boolean,
): string {
  if (restore)
    return "Existing phone and marketing preferences are retained unless new details or opt-in are supplied.";
  return mode === "INVITE"
    ? "Setup invites are single-use. Customers choose their own password and verify their email."
    : "The initial password and first-sign-in preferences apply to this account.";
}
