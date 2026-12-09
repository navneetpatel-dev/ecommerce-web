"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { scrollIntoViewIfHidden } from "@/shared/utils/dom/scrollIntoViewIfHidden";
import { useCartCashbackOffers } from "@/features/cashback";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useCartCouponSection } from "../coupons/useCartCouponSection.hook";
import { useCartSummaryOffers } from "../offers/useCartSummaryOffers.hook";

function keepOfferVisible(item: Element, summary: HTMLElement) {
  const viewportTop = summary.getBoundingClientRect().top + summary.clientTop;
  const bounds = item.getBoundingClientRect();
  const top = bounds.top - viewportTop;
  const bottom = bounds.bottom - viewportTop - summary.clientHeight;
  // When the section is too tall to fit, keep its heading visible.
  if (top < 0) summary.scrollTop += top;
  else if (bottom > 0) summary.scrollTop += Math.min(top, bottom);
}

export function useCartDrawerOffers() {
  const accordionRef = useRef<HTMLDivElement>(null);
  const [{ openPanel, swapping }, setPanel] = useState({
    openPanel: "",
    swapping: false,
  });
  const setOpenPanel = useCallback((next: string) => {
    setPanel((current) => ({
      openPanel: next,
      swapping: Boolean(
        current.openPanel && next && current.openPanel !== next,
      ),
    }));
  }, []);

  useEffect(() => {
    if (!openPanel) return;
    let current = true;
    let sizeObserver: ResizeObserver | undefined;
    const frame = requestAnimationFrame(() => {
      const accordion = accordionRef.current;
      const item = accordion?.querySelector(':scope > [data-state="open"]');
      if (!item || !accordion) return;

      // Switching sections collapses one panel while the other expands.
      const animations = Array.from(
        accordion.querySelectorAll("[data-cart-offer-content]"),
      ).flatMap((content) => content.getAnimations?.() ?? []);

      const summary = window.matchMedia?.("(width < 640px)").matches
        ? accordion.closest<HTMLElement>("[data-cart-summary-details]")
        : null;

      if (
        summary &&
        animations.length &&
        typeof ResizeObserver !== "undefined"
      ) {
        // Follow the growing panel within the same movement as its expansion.
        sizeObserver = new ResizeObserver(() =>
          keepOfferVisible(item, summary),
        );
        sizeObserver.observe(item);
      }

      void Promise.allSettled(animations.map(({ finished }) => finished)).then(
        () => {
          sizeObserver?.disconnect();
          if (!current || item.getAttribute("data-state") !== "open") return;

          if (sizeObserver && summary) keepOfferVisible(item, summary);
          else scrollIntoViewIfHidden(item);
        },
      );
    });
    return () => {
      current = false;
      cancelAnimationFrame(frame);
      sizeObserver?.disconnect();
    };
  }, [openPanel]);

  const { couponProps, categoryIds } = useCartSummaryOffers();
  const { offersLabel } = useCartCouponSection(couponProps);
  const cashbackOffers = useCartCashbackOffers(categoryIds);

  return {
    accordionRef,
    openPanel,
    setOpenPanel,
    swapping,
    couponProps,
    offersLabel,
    cashbackOffers,
    cashbackLabel: formatLabel(LABELS.cashbackCartOffersCount, {
      count: cashbackOffers.length,
    }),
  };
}
