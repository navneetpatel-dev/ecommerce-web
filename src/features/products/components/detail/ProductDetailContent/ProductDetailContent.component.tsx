"use client";

import { Breadcrumbs } from "@/shared/components/navigation/Breadcrumbs.component";
import { ProductRelatedRails } from "../../related/ProductRelatedRails.component";
import { ProductGallery } from "../../gallery/ProductGallery.component";
import { ProductBuyBoxColumn } from "./ProductBuyBoxColumn.component";
import { DetailTabsSection } from "./DetailTabsSection.component";
import { StickyAddToCartBar } from "./StickyAddToCartBar.component";
import { useProductDetailContent } from "../../../hooks/detail/useProductDetailContent.hook";
import { PRODUCT_DETAIL_CONTENT_STYLES } from "../../../styles/detail/productDetailContent.styles";
import type { ProductDetailContentProps } from "../../../types/detail/types";

export function ProductDetailContent({
  product,
  preview = false,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  isAddingToCart = false,
  cartControl,
  canAddToCart = true,
  needsOptionSelection = false,
  variantUnavailable = false,
  selectedImage,
  onSelectImage,
  showStickyBar = false,
  addSectionRef,
  breadcrumbItems,
  variantSelection,
  freeShippingThreshold,
  returnWindowDays,
  returnsAllowed,
}: ProductDetailContentProps) {
  const {
    setDeliveryBlocked,
    detailTab,
    setDetailTab,
    displayStock,
    addDisabled,
    isSoldOut,
    reviewCount,
    avgRating,
    displayPrice,
    compareAtPrice,
    showMrp,
    discountPercent,
    taxInclusiveEstimate,
    resolvedVariant,
    warrantyTypeLabel,
    sellerScore,
    categoryName,
    addToCartLabel,
    addToCartHint,
    isStickyBarVisible,
    handleReviewsClick,
  } = useProductDetailContent({
    product,
    variantSelection,
    canAddToCart,
    needsOptionSelection,
    variantUnavailable,
    isAddingToCart,
    showStickyBar,
    preview,
  });

  return (
    <div className={PRODUCT_DETAIL_CONTENT_STYLES.container}>
      <Breadcrumbs
        items={breadcrumbItems}
        compactOnMobile={!preview}
        className={PRODUCT_DETAIL_CONTENT_STYLES.breadcrumbs}
      />

      <div className={PRODUCT_DETAIL_CONTENT_STYLES.layoutGrid}>
        <ProductGallery
          product={product}
          resolvedVariant={resolvedVariant}
          selectedImage={selectedImage}
          onSelect={onSelectImage}
        />

        <ProductBuyBoxColumn
          product={product}
          addSectionRef={addSectionRef}
          resolvedVariant={resolvedVariant}
          sellerScore={sellerScore}
          avgRating={avgRating}
          reviewCount={reviewCount}
          onReviewsClick={handleReviewsClick}
          displayPrice={displayPrice}
          compareAtPrice={compareAtPrice}
          showMrp={showMrp}
          discountPercent={discountPercent}
          gstPercentage={Number(product.gstPercentage ?? 0)}
          taxInclusiveEstimate={taxInclusiveEstimate}
          displayStock={displayStock}
          needsOptionSelection={needsOptionSelection}
          variantUnavailable={variantUnavailable}
          canAddToCart={canAddToCart}
          variantSelection={variantSelection}
          addDisabled={addDisabled}
          isSoldOut={isSoldOut}
          addToCartHint={addToCartHint}
          addToCartLabel={addToCartLabel}
          isAddingToCart={isAddingToCart}
          cartControl={cartControl}
          onDeliveryBlockedChange={setDeliveryBlocked}
          isWishlisted={isWishlisted}
          onToggleWishlist={onToggleWishlist}
          onAddToCart={onAddToCart}
          freeShippingThreshold={freeShippingThreshold}
          returnWindowDays={returnWindowDays}
          returnsAllowed={returnsAllowed}
          warrantyTypeLabel={warrantyTypeLabel}
          hideRating={preview}
          preview={preview}
        />
      </div>

      <DetailTabsSection
        product={product}
        detailTab={detailTab}
        onTabChange={setDetailTab}
        resolvedVariant={resolvedVariant}
        categoryName={categoryName}
        displayStock={displayStock}
        reviewCount={reviewCount}
        showCommunity={!preview}
      />

      {preview ? null : (
        <ProductRelatedRails
          productId={product.id}
          categoryId={product.categoryId}
          vendorId={product.vendor?.id}
        />
      )}

      <StickyAddToCartBar
        visible={
          (isStickyBarVisible || (showStickyBar && Boolean(cartControl))) &&
          !preview
        }
        cartControl={cartControl}
        productName={product.name}
        displayPrice={displayPrice}
        addDisabled={addDisabled}
        addToCartHint={addToCartHint}
        addLabel={addToCartLabel}
        isAddingToCart={isAddingToCart}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}
