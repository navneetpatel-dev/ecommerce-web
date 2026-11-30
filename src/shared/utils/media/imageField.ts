/** Keys that hold a single image URL or list of image URLs on table/detail records. */
const IMAGE_FIELD_KEYS = new Set([
  "image",
  "imageurl",
  "images",
  "imageurls",
  "coverimage",
  "coverimageurl",
  "avatar",
  "avatarurl",
  "logo",
  "logourl",
  "bannerurl",
  "thumbnail",
  "thumbnailurl",
  "photo",
  "photos",
  "photourl",
  "photourls",
  "disputeevidenceurls",
  "disputeevidence",
  "evidenceurls",
  "evidence",
  "evidencephotos",
  "proof",
  "proofs",
  "proofurl",
  "proofurls",
  "receipt",
  "receipts",
  "receipturl",
  "receipturls",
  "screenshot",
  "screenshots",
  "attachment",
  "attachments",
  "documenturl",
  "documenturls",
  "media",
]);

export function isImageFieldKey(key: string): boolean {
  const normalized = key.replace(/[_-]/g, "").toLowerCase();
  if (IMAGE_FIELD_KEYS.has(normalized)) return true;
  return /(?:image|photo|avatar|logo|banner|thumbnail|evidence|proof|receipt|screenshot)(?:urls?|src)?$/i.test(
    key,
  );
}

function isLikelyImageUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) return true;
  if (/^https?:\/\//i.test(trimmed)) return true;
  return /\.(png|jpe?g|gif|webp|avif|svg)(\?|$)/i.test(trimmed);
}

/** Normalize a detail/table cell value into zero or more image URLs. */
export function extractImageUrls(value: unknown): string[] {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed && isLikelyImageUrl(trimmed) ? [trimmed] : [];
  }

  if (Array.isArray(value)) {
    return value
      .flatMap((item) => {
        if (typeof item === "string") return extractImageUrls(item);
        if (item != null && typeof item === "object") {
          const row = item as Record<string, unknown>;
          const nested =
            row.url ?? row.imageUrl ?? row.src ?? row.href ?? row.path;
          if (typeof nested === "string") return extractImageUrls(nested);
        }
        return [];
      })
      .filter(Boolean);
  }

  if (value != null && typeof value === "object") {
    const row = value as Record<string, unknown>;
    const nested = row.url ?? row.imageUrl ?? row.src;
    if (typeof nested === "string") return extractImageUrls(nested);
  }

  return [];
}

export type MediaItemEntry = {
  url: string;
  kind: "image" | "video";
};

function isLikelyVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov|m4v|ogg)(\?|$)/i.test(url.trim());
}

/** Normalize a detail/table cell value into typed image/video entries. */
export function extractMediaItems(value: unknown): MediaItemEntry[] {
  if (typeof value === "string") {
    return extractImageUrls(value).map((url) => ({
      url,
      kind: isLikelyVideoUrl(url) ? "video" : "image",
    }));
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => extractMediaItems(item));
  }

  if (value != null && typeof value === "object") {
    const row = value as Record<string, unknown>;
    const nested = row.url ?? row.imageUrl ?? row.src ?? row.href ?? row.path;
    if (typeof nested === "string") {
      const urls = extractImageUrls(nested);
      const isVideo =
        String(row.type ?? "").toUpperCase() === "VIDEO" ||
        isLikelyVideoUrl(nested);
      return urls.map((url) => ({ url, kind: isVideo ? "video" : "image" }));
    }
  }

  return [];
}

export function isImageDetailValue(key: string, value: unknown): boolean {
  if (!isImageFieldKey(key)) return false;
  return extractImageUrls(value).length > 0;
}
