export interface ImageViewerItem {
  id: string;
  url: string;
  kind?: "image" | "video";
  alt?: string;
  unoptimized?: boolean;
}
