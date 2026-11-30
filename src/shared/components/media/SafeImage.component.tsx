import Image, { type ImageProps } from "next/image";
import type { ReactNode } from "react";
import { LABELS } from "@/shared/constants/labels";
import { canOptimizeImage } from "@/shared/utils/media/canOptimizeImage";
import { ProductImagePlaceholder } from "./ProductImagePlaceholder.component";

type SafeImageProps = ImageProps & {
  /** Shown for a picture on a host the app does not list; the unavailable graphic by default. */
  fallback?: ReactNode;
};

/**
 * `next/image` for addresses that came from data. On a host the config does not list it throws in
 * development, taking the page with it, so such a picture is not handed to it at all.
 */
export function SafeImage({ fallback, alt, ...props }: SafeImageProps) {
  const refused =
    !props.unoptimized &&
    typeof props.src === "string" &&
    !canOptimizeImage(props.src);

  if (!refused) return <Image alt={alt} {...props} />;
  return fallback === undefined ? (
    <ProductImagePlaceholder label={alt || LABELS.imageNotAvailable} />
  ) : (
    <>{fallback}</>
  );
}
