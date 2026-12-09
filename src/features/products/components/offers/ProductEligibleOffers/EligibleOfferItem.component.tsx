"use client";

import { Check, Copy } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard.hook";
import { offerDetailText, offerDisplayName } from "@/features/coupons";
import type { EligibleCoupon } from "@/shared/api/types";
import { productEligibleOffersStyles } from "../../../styles/offers/productEligibleOffers.styles";

interface EligibleOfferItemProps {
  offer: EligibleCoupon;
}

/** One offer: the code to copy, its name, and what it gives. */
export function EligibleOfferItem({ offer }: EligibleOfferItemProps) {
  const { copied, copy } = useCopyToClipboard();
  const displayName = offerDisplayName(offer);
  const detail = offerDetailText(offer);
  const hasDistinctName = displayName !== offer.code;
  const copyLabel = formatLabel(LABELS.offerCopyCodeAria, { code: offer.code });
  const handleCopyCode = () => copy(offer.code);

  return (
    <li className={productEligibleOffersStyles.offerItem}>
      <div className={productEligibleOffersStyles.offerInfo}>
        <p className={productEligibleOffersStyles.offerName}>
          {hasDistinctName ? displayName : detail}
        </p>
        {hasDistinctName && detail !== displayName && (
          <p className={productEligibleOffersStyles.offerDetail}>{detail}</p>
        )}
      </div>
      <button
        type="button"
        onClick={handleCopyCode}
        title={copied ? LABELS.offerCodeCopiedTitle : copyLabel}
        className={productEligibleOffersStyles.offerCodeBadge}
        aria-label={copyLabel}
      >
        <span className={productEligibleOffersStyles.offerCode}>
          {offer.code}
        </span>
        {copied ? (
          <Check
            className={productEligibleOffersStyles.copiedIcon}
            aria-hidden
          />
        ) : (
          <Copy className={productEligibleOffersStyles.copyIcon} aria-hidden />
        )}
      </button>
      <span role="status" className={productEligibleOffersStyles.srOnly}>
        {copied ? LABELS.offerCodeCopied : ""}
      </span>
    </li>
  );
}
