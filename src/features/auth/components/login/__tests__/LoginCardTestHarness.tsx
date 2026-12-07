import { vi } from "vitest";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginCard } from "../LoginCard.component";
import {
  LoginSchema,
  type LoginInput,
} from "../../../schemas/auth/auth.schema";

/** The login card wired to a real form, for the card's tests. */
export function LoginCardTestHarness() {
  const form = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "" },
  });

  return (
    <LoginCard
      form={form}
      onSubmit={vi.fn()}
      error={null}
      isPending={false}
      oauthRedirect={null}
    />
  );
}
