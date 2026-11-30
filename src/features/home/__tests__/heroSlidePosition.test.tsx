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

describe("the home banner's position", () => {
  /** Thirteen dots are wider than a phone, so phones are told the position instead. */
  it("is a counter on phones, with the dots from tablets up", async () => {
    render(<HeroSection slides={slides} autoplayMs={600_000} />);

    const counter = screen.getByText("1 / 13").closest("p")!;
    expect(counter).toHaveClass("md:hidden");
    expect(counter).toHaveTextContent("Slide 1 of 13");
    expect(screen.getByRole("group", { name: LABELS.chooseSlide })).toHaveClass(
      "hidden",
      "md:flex",
    );

    await act(() =>
      userEvent
        .setup()
        .click(screen.getAllByRole("button", { name: /next/i })[0]!),
    );
    expect(screen.getByText("2 / 13")).toBeInTheDocument();
  });
});
