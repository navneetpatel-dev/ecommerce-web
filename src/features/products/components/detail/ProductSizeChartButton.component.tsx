"use client";

import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { Ruler } from "lucide-react";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { Button } from "@/shared/components/ui/button";
import { ViewDetailsDialog } from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { productDetailsMiscStyles } from "../../styles/detail/productDetailsMisc.styles";

interface ProductSizeChartButtonProps {
  url: string;
  productName: string;
}

export function ProductSizeChartButton({
  url,
  productName,
}: ProductSizeChartButtonProps) {
  return (
    <ViewDetailsDialog
      trigger={
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={productDetailsMiscStyles.sizeChartButton}
        >
          {LABELS.sizeChart}
        </Button>
      }
      icon={Ruler}
      title={LABELS.sizeChart}
      description={productName}
      size="lg"
      hideFooter
    >
      <ImageViewerTrigger
        src={url}
        title={LABELS.sizeChart}
        className="block w-full"
      >
        <SafeImage
          src={url}
          alt={formatLabel(LABELS.sizeChartForProduct, { name: productName })}
          width={1200}
          height={1600}
          sizes="(min-width: 48rem) 42rem, 100vw"
          className={productDetailsMiscStyles.sizeChartImage}
        />
      </ImageViewerTrigger>
    </ViewDetailsDialog>
  );
}
