import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { markForcedSignOut } from "@/shared/utils/auth/sessionExpiryNotice";
import { useLoginForm } from "../hooks/login/useLoginForm.hook";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("../api/auth/auth.queries", () => ({
  useLogin: () => ({ error: null }),
}));
function Notice() {
  const { forcedSignOut, error } = useLoginForm();
  return <p>{error ?? (forcedSignOut ? "expired" : "login")}</p>;
}

it.each([undefined, "Account suspended"])(
  "defers %s until hydration and consumes it once",
  async (reason) => {
    markForcedSignOut(reason);
    const view = (
      <StrictMode>
        <Notice />
      </StrictMode>
    );
    const container = document.createElement("div");
    document.body.appendChild(container);
    container.innerHTML = renderToString(view);
    expect(container.textContent).toBe("login");
    const page = render(view, { container, hydrate: true });
    expect(await screen.findByText(reason ?? "expired")).toBeVisible();
    page.unmount();
    render(view);
    expect(await screen.findByText("login")).toBeVisible();
  },
);
