import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { viewDetailsStyles as styles } from "@/shared/styles/dialogs/viewDetails.styles";
import {
  ViewDetailsFacts,
  ViewDetailsSection,
} from "../ViewDetailsDialog.component";

export function VendorProductDetailSummary({
  product,
}: {
  product: Record<string, unknown>;
}) {
  const image = Array.isArray(product.images) ? product.images[0] : undefined;
  const imageUrl =
    typeof product.imageUrl === "string"
      ? product.imageUrl
      : typeof image === "string"
        ? image
        : typeof image?.url === "string"
          ? image.url
          : undefined;
  const price = product.displayPrice ?? product.basePrice ?? product.price;
  const singleVariant =
    Array.isArray(product.variants) && product.variants.length === 1
      ? product.variants[0]
      : null;
  const sku =
    typeof product.sku === "string"
      ? product.sku
      : typeof singleVariant?.sku === "string"
        ? singleVariant.sku
        : null;
  const facts = [
    {
      label: "SKU",
      value: sku,
    },
    {
      label: "Price",
      value: typeof price === "number" ? formatInr(price) : null,
    },
    {
      label: "Available",
      value: typeof product.stock === "number" ? product.stock : null,
    },
  ].filter(({ value }) => value !== null);
  const category =
    typeof product.categoryName === "string"
      ? product.categoryName
      : product.category &&
          typeof product.category === "object" &&
          "name" in product.category &&
          typeof product.category.name === "string"
        ? product.category.name
        : null;
  const listing = [
    { label: "Category", value: category },
    {
      label: "Brand",
      value: typeof product.brand === "string" ? product.brand : null,
    },
    {
      label: "Weight (g)",
      value:
        typeof product.weightGrams === "number" ? product.weightGrams : null,
    },
  ].filter(({ value }) => value !== null);

  return (
    <>
      <div data-dialog-section="surface" className={styles.productHero}>
        <div className={styles.productImage}>
          <PreviewableMediaImage
            src={imageUrl}
            alt={String(product.name ?? product.productName ?? "Product")}
            sizes="144px"
          />
        </div>
        <div className={styles.productInfo}>
          {typeof product.status === "string" ? (
            <StatusBadge status={product.status} />
          ) : null}
          {facts.length ? <ViewDetailsFacts facts={facts} summary /> : null}
        </div>
      </div>
      {listing.length ? (
        <ViewDetailsSection title="Listing details">
          <ViewDetailsFacts facts={listing} />
        </ViewDetailsSection>
      ) : null}
    </>
  );
}
