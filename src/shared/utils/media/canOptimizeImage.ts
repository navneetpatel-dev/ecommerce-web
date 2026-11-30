import {
  isAllowedImageSrc,
  remoteImagePatterns,
} from "@/shared/config/imageHosts.mjs";

const patterns = remoteImagePatterns(process.env.NEXT_PUBLIC_API_URL);

/** Whether this picture's address is one the app's image component accepts. */
export function canOptimizeImage(src: string) {
  return isAllowedImageSrc(src, patterns);
}
