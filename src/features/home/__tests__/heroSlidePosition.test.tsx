import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { HeroSection } from "../components/hero/HeroSection/HeroSection.component";

const slides = Array.from({ length: 13 }, (_, index) => ({
  id: `slide-${index}`,
  eyebrow: "Featured",
  headline: `Offer ${index + 1}`,
  subheadline: "",
  ctaLabel: "Shop now",
  ctaHref: "/products",
  imageSrc: "/slide.png",
  imageAlt: `Offer ${index + 1}`,
}));

beforeAll(() => {
  // jsdom has no media queries; the carousel asks about reduced motion.
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
  }));
});

describe("the home banner controls", () => {
  it("keeps arrow navigation and desktop dots without pause or a numeric counter", async () => {
    render(<HeroSection slides={slides} autoplayMs={600_000} />);

    expect(screen.queryByText("1 / 13")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /pause slideshow|play slideshow/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("group", { name: LABELS.chooseSlide })).toHaveClass(
      "hidden",
      "md:flex",
    );

    await act(() =>
      userEvent
        .setup()
        .click(screen.getAllByRole("button", { name: /next/i })[0]!),
    );
    expect(
      screen.getByRole("button", { name: "Slide 2 of 13" }),
    ).toHaveAttribute("aria-current", "true");
    expect(screen.queryByText("2 / 13")).not.toBeInTheDocument();
  });
});
