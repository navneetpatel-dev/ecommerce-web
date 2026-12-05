import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { LoginCard } from "../LoginCard.component";
import type { LoginInput } from "../../../schemas/auth/auth.schema";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

function Harness() {
  const form = useForm<LoginInput>({
    defaultValues: { email: "", password: "" },
  });
  return (
    <LoginCard form={form} onSubmit={vi.fn()} error={null} isPending={false} />
  );
}

describe("LoginCard seller CTA", () => {
  it("links to vendor registration via Become a Seller", () => {
    render(<Harness />);
    const link = screen.getByRole("link", { name: /become a seller/i });
    expect(link).toHaveAttribute("href", "/vendor/register");
  });
});
