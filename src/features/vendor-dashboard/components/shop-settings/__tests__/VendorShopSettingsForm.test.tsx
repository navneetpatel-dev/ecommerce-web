import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { VendorShopSettingsForm } from "../VendorShopSettingsForm/index";

vi.mock("../VendorShopSettingsForm/KycChecklistSection.component", () => ({
  KycChecklistSection: () => (
    <div data-testid="kyc-checklist-section">KYC Checklist</div>
  ),
}));

vi.mock("../VendorShopSettingsForm/CategoriesSection.component", () => ({
  CategoriesSection: () => (
    <div data-testid="categories-section">Categories</div>
  ),
}));

vi.mock("../VendorShopSettingsForm/UploadsSection.component", () => ({
  UploadsSection: () => <div data-testid="uploads-section">Uploads</div>,
}));

vi.mock("../VendorShopSettingsForm/FulfillmentSection.component", () => ({
  FulfillmentSection: () => (
    <div data-testid="fulfillment-section">Fulfillment</div>
  ),
}));

vi.mock("../VendorShopSettingsForm/BankDetailsSection.component", () => ({
  BankDetailsSection: () => (
    <div data-testid="bank-details-section">Bank Details</div>
  ),
}));

const baseProps = {
  vendorId: "v1",
  businessName: "Test Store",
  returnShippingFee: null,
  codEnabled: true,
  payoutFrequency: null,
  bankDetails: {
    accountHolderName: "Owner",
    bankName: "HDFC Bank",
    accountNumber: "123456789012",
    ifscCode: "HDFC0001234",
  },
  savedAccountNumber: "123456789012",
  confirmAccountNumber: "123456789012",
  logoUrl: null,
  bannerUrl: null,
  entityType: "SOLE_PROPRIETORSHIP" as const,
  categoryIds: ["cat-1"],
  checklistKey: 0,
  saving: false,
  onReturnShippingFeeChange: vi.fn(),
  onCodEnabledChange: vi.fn(),
  onPayoutFrequencyChange: vi.fn(),
  onConfirmAccountNumberChange: vi.fn(),
  onLogoUploaded: vi.fn(),
  onBannerUploaded: vi.fn(),
  onEntityTypeChange: vi.fn(),
  onCategoryIdsChange: vi.fn(),
  onSaveCategories: vi.fn(),
  onSave: vi.fn(),
  onClearOverride: vi.fn(),
};

describe("VendorShopSettingsForm onboarding vs approved visibility", () => {
  it("shows only KYC checklist when PENDING and bank/categories are already provided", () => {
    render(<VendorShopSettingsForm {...baseProps} vendorStatus="PENDING" />);

    expect(screen.getByTestId("kyc-checklist-section")).toBeInTheDocument();
    expect(screen.queryByTestId("categories-section")).not.toBeInTheDocument();
    expect(screen.queryByTestId("uploads-section")).not.toBeInTheDocument();
    expect(screen.queryByTestId("fulfillment-section")).not.toBeInTheDocument();
    expect(
      screen.queryByTestId("bank-details-section"),
    ).not.toBeInTheDocument();
  });

  it("shows other store settings and hides KYC checklist once APPROVED", () => {
    render(<VendorShopSettingsForm {...baseProps} vendorStatus="APPROVED" />);

    expect(
      screen.queryByTestId("kyc-checklist-section"),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId("categories-section")).toBeInTheDocument();
    expect(screen.getByTestId("uploads-section")).toBeInTheDocument();
    expect(screen.getByTestId("fulfillment-section")).toBeInTheDocument();
    expect(screen.getByTestId("bank-details-section")).toBeInTheDocument();
  });
});
