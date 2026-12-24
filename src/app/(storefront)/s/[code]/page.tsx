import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import {
  fetchShortLink,
  safeRedirectPath,
} from "@/shared/utils/sharing/shortLink";
import { shortLinkMetadata } from "@/shared/utils/sharing/shortLinkMetadata";

interface Props {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  return shortLinkMetadata(await fetchShortLink(code), code);
}

export default async function ShortLinkPreviewPage({ params }: Props) {
  const { code } = await params;
  const link = await fetchShortLink(code);
  if (!link) notFound();

  const targetUrl = safeRedirectPath(link.targetUrl);
  const name = link.metadata?.name || "Product";
  const imageUrl = link.metadata?.imageUrl;
  const price = link.metadata?.price;

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <div className="w-full max-w-md rounded-lg border border-line bg-surface p-6 shadow-elevation-1 text-center">
        {imageUrl ? (
          <div className="mx-auto mb-4 h-32 w-32 overflow-hidden rounded-lg border border-line bg-surface-raised">
            <ImageViewerTrigger
              src={imageUrl}
              title={name}
              className="block size-full"
            >
              <SafeImage
                src={imageUrl}
                alt={name}
                width={128}
                height={128}
                unoptimized
                className="h-full w-full object-cover"
              />
            </ImageViewerTrigger>
          </div>
        ) : null}
        <h1 className="text-body-lg font-semibold text-ink">{name}</h1>
        {price != null ? (
          <p className="mt-1 font-medium text-brand">{formatInr(price)}</p>
        ) : null}
        <Link
          href={targetUrl}
          className="mt-5 inline-block rounded-md bg-ink px-4 py-2 text-body-sm font-medium text-paper transition-colors hover:bg-ink/90 tap-target"
        >
          Continue to product
        </Link>
      </div>
    </div>
  );
}
