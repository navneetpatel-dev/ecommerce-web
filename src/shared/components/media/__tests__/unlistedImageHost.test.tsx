import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VendorLogo } from "@/shared/components/orders/VendorLogo.component";
import {
  remoteImagePatterns,
  isAllowedImageSrc,
} from "@/shared/config/imageHosts.mjs";
import { LABELS } from "@/shared/constants/labels";
import { MediaImage } from "../MediaImage.component";
import { SafeImage } from "../SafeImage.component";

const UNLISTED = "https://i.pravatar.cc/150?u=1";
const LISTED = "https://images.unsplash.com/photo-1";

/**
 * next/image throws in development for a host the config does not list, taking the whole page
 * with it, and in production the picture fails to load. Neither is asked of it.
 */
describe("a picture on a host the app does not list", () => {
  it("shows the unavailable picture instead", () => {
    const unavailable = vi.fn();
    const { container } = render(
      <MediaImage
        src={UNLISTED}
        alt="Avatar"
        onUnavailableChange={unavailable}
      />,
    );
    expect(container.querySelector("img")).toBeNull();
    expect(
      screen.getByRole("img", { name: LABELS.imageNotAvailable }),
    ).toBeInTheDocument();
    expect(unavailable).toHaveBeenLastCalledWith(true);
  });

  it("leaves a shop logo as the shop's initial", () => {
    const { container } = render(
      <VendorLogo logoUrl={UNLISTED} businessName="Kettle House" />,
    );
    expect(container.querySelector("img")).toBeNull();
    expect(container).toHaveTextContent("K");
  });

  it("is still shown when it is loaded as it is, without the optimizer", () => {
    render(
      <SafeImage
        src={UNLISTED}
        alt="Shared"
        width={10}
        height={10}
        unoptimized
      />,
    );
    expect(screen.getByRole("img", { name: "Shared" }).tagName).toBe("IMG");
  });

  it("leaves listed and local pictures alone", () => {
    render(<MediaImage src={LISTED} alt="Photo" />);
    expect(screen.getByRole("img", { name: "Photo" }).tagName).toBe("IMG");
  });

  it("is told apart the way the config lists hosts", () => {
    const patterns = remoteImagePatterns("https://api.shop.example");
    for (const src of [
      LISTED,
      "https://lh3.googleusercontent.com/a/photo",
      "https://bucket.s3.ap-south-1.amazonaws.com/p.jpg",
      "http://localhost:9000/uploads/p.jpg",
      "https://api.shop.example/p.jpg",
      "/local.png",
      "data:image/png;base64,AA==",
      "blob:http://localhost/1",
    ]) {
      expect([src, isAllowedImageSrc(src, patterns)]).toEqual([src, true]);
    }
    for (const src of [
      UNLISTED,
      "http://images.unsplash.com/p.jpg",
      "https://amazonaws.com.evil.example/p.jpg",
      "https://evilamazonaws.com/p.jpg",
      "//images.unsplash.com/p.jpg",
      "not a url",
      "",
    ]) {
      expect([src, isAllowedImageSrc(src, patterns)]).toEqual([src, false]);
    }
  });
});
