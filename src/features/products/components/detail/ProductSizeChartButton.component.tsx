"use client";

import { Ruler } from "lucide-react";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { Button } from "@/shared/components/ui/button";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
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
    <AppDialog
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
      eyebrow="Sizing guide"
      title={LABELS.sizeChart}
      description={productName}
      size="lg"
      hideFooter
    >
      <SafeImage
        src={url}
        alt={formatLabel(LABELS.sizeChartForProduct, { name: productName })}
        width={1200}
        height={1600}
        sizes="(min-width: 48rem) 42rem, 100vw"
        className={productDetailsMiscStyles.sizeChartImage}
      />
    </AppDialog>
  );
}
