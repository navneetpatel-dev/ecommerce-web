"use client";

import { cn } from "@/shared/utils/dom/cn";
import { CashbackOfferDetailList } from "@/features/cashback";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion";
import { CartCouponSection } from "../coupons/CartCouponSection.component";
import { useCartDrawerOffers } from "../../hooks/drawer/useCartDrawerOffers.hook";
import { cartDrawerOffersStyles as styles } from "../../styles/drawer/cartDrawerOffers.styles";

/** Offers and cashback, one open at a time, each scrolling inside its own capped panel. */
export function CartDrawerOffers() {
  const {
    couponProps,
    offersLabel,
    cashbackOffers,
    cashbackLabel,
    accordionRef,
    openPanel,
    setOpenPanel,
    swapping,
  } = useCartDrawerOffers();

  return (
    <Accordion
      ref={accordionRef}
      type="single"
      collapsible
      value={openPanel}
      onValueChange={setOpenPanel}
      className={cn(styles.root, swapping && styles.swapping)}
    >
      <AccordionItem value="offers" className={styles.item}>
        <AccordionTrigger className={styles.trigger}>
          {offersLabel}
        </AccordionTrigger>
        <AccordionContent data-cart-offer-content="" className={styles.content}>
          <div className={styles.panel}>
            <CartCouponSection {...couponProps} compact plainOffers />
          </div>
        </AccordionContent>
      </AccordionItem>
      {cashbackOffers.length > 0 ? (
        <AccordionItem value="cashback" className={styles.item}>
          <AccordionTrigger className={styles.trigger}>
            {cashbackLabel}
          </AccordionTrigger>
          <AccordionContent
            data-cart-offer-content=""
            className={styles.content}
          >
            <div className={styles.panel}>
              <CashbackOfferDetailList offers={cashbackOffers} />
            </div>
          </AccordionContent>
        </AccordionItem>
      ) : null}
    </Accordion>
  );
}
