import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RatingStars } from "@/shared/components/display/RatingStars.component";
import { TextEyebrow } from "@/shared/components/display/TextEyebrow.component";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { SpotlightVendor } from "../../hooks/vendor-spotlight/useVendorSpotlight.hook";
import { vendorSpotlightSectionStyles as styles } from "../../styles/vendor-spotlight/vendorSpotlightSection.styles";

interface VendorSpotlightSectionProps {
  vendors: SpotlightVendor[];
  isLoading?: boolean;
}

function vendorInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function vendorHref(vendor: SpotlightVendor) {
  return vendor.slug
    ? PATHS.vendorPage(vendor.slug)
    : `${PATHS.products}?vendorId=${vendor.id}`;
}

export function VendorSpotlightSection({
  vendors,
  isLoading,
}: VendorSpotlightSectionProps) {
  if (isLoading) {
    return (
      <section>
        <div className={styles.loadingHeader}>
          <TextEyebrow brand>{LABELS.homeCuratedMakers}</TextEyebrow>
          <h2 className={styles.heading}>{LABELS.homeVendorSpotlight}</h2>
        </div>
        <div className={styles.grid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={styles.skeletonCard}>
              <Skeleton className={styles.skeletonMedia} />
              <div className={styles.skeletonBody}>
                <Skeleton className={styles.skeletonTitle} />
                <Skeleton className={styles.skeletonText} />
                <Skeleton className={styles.skeletonMeta} />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!vendors.length) return null;

  return (
    <section>
      <div className={styles.headerRow}>
        <div>
          <TextEyebrow brand className={styles.eyebrow}>
            {LABELS.homeCuratedMakers}
          </TextEyebrow>
          <h2 className={styles.heading}>{LABELS.homeVendorSpotlight}</h2>
        </div>
        <Link href={PATHS.products} className={styles.browseAllLink}>
          {LABELS.homeBrowseAll} <ArrowRight size={14} />
        </Link>
      </div>

      <div className={styles.grid}>
        {vendors.map((vendor) => (
          <article key={vendor.id} className={styles.card}>
            <ImageViewerTrigger
              src={vendor.logoUrl || vendor.coverImageUrl}
              title={vendor.businessName}
              className={styles.mediaWrapper}
            >
              {vendor.logoUrl || vendor.coverImageUrl ? (
                <MediaImage
                  src={(vendor.logoUrl || vendor.coverImageUrl)!}
                  alt={
                    vendor.logoUrl
                      ? `${vendor.businessName} logo`
                      : `${vendor.highlightProduct} from ${vendor.businessName}`
                  }
                  unavailableLabel={`${vendor.businessName} image not available`}
                  imageClassName={styles.imageCover}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className={styles.mediaImage}
                />
              ) : (
                <div className={styles.fallbackWrapper}>
                  <span className={styles.fallbackInitials}>
                    {vendorInitials(vendor.businessName) || "V"}
                  </span>
                </div>
              )}
            </ImageViewerTrigger>

            <Link href={vendorHref(vendor)} className={styles.cardBody}>
              <div>
                <h3 className={styles.vendorName}>{vendor.businessName}</h3>
                <p className={styles.vendorKnownFor}>
                  {formatLabel(LABELS.homeKnownFor, {
                    product: vendor.highlightProduct,
                  })}
                </p>
              </div>

              <RatingStars
                value={vendor.avgRating}
                count={vendor.avgRating > 0 ? undefined : 0}
                size="sm"
              />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
