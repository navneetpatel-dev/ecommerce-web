import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import type { VendorRegisterInput } from "../../../schemas/register/vendor.schema";
import { VendorRegisterForm } from "../VendorRegisterForm/index";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("@/features/products", () => ({
  productsApi: {
    categoryPicker: vi.fn().mockResolvedValue({
      items: [],
      total: 0,
      page: 1,
      limit: 6,
      totalPages: 1,
    }),
  },
}));

function Harness({
  signedInCustomerEmail = null,
  signupSuccessEmail = null,
}: {
  signedInCustomerEmail?: string | null;
  signupSuccessEmail?: string | null;
}) {
  const form = useForm<VendorRegisterInput>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      businessName: "",
      bankName: "",
      accountHolderName: "",
      accountNumber: "",
      ifscCode: "",
      categoryIds: [],
    },
  });

  return (
    <VendorRegisterForm
      form={form}
      onSubmit={vi.fn()}
      error={null}
      isPending={false}
      signedInCustomerEmail={signedInCustomerEmail}
      onSignOutCustomer={vi.fn()}
      signupSuccessEmail={signupSuccessEmail}
    />
  );
}

describe("VendorRegisterForm standalone signup", () => {
  it("renders Account credentials fields without upgrade banner", () => {
    const client = new QueryClient();
    render(
      <QueryClientProvider client={client}>
        <Harness />
      </QueryClientProvider>,
    );

    expect(screen.queryByText(/new seller account/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Account credentials" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Password *")).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
  });

  it("prompts signed-in Customers to sign out and use a separate email", () => {
    const client = new QueryClient();
    render(
      <QueryClientProvider client={client}>
        <Harness signedInCustomerEmail="shopper@example.com" />
      </QueryClientProvider>,
    );

    expect(
      screen.getByText(/signed in as customer \(shopper@example\.com\)/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign out & continue/i }),
    ).toBeInTheDocument();
  });

  it("renders verification success card after signup", () => {
    const client = new QueryClient();
    render(
      <QueryClientProvider client={client}>
        <Harness signupSuccessEmail="newshop@example.com" />
      </QueryClientProvider>,
    );

    expect(
      screen.getByRole("heading", { name: /verify your seller email/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("newshop@example.com")).toBeInTheDocument();
  });
});
