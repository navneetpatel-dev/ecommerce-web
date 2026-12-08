"use client";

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
  const { couponProps, offersLabel, cashbackOffers, cashbackLabel } =
    useCartDrawerOffers();

  return (
    <Accordion type="single" collapsible className={styles.root}>
      <AccordionItem value="offers" className={styles.item}>
        <AccordionTrigger className={styles.trigger}>
          {offersLabel}
        </AccordionTrigger>
        <AccordionContent className={styles.content}>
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
          <AccordionContent className={styles.content}>
            <div className={styles.panel}>
              <CashbackOfferDetailList offers={cashbackOffers} />
            </div>
          </AccordionContent>
        </AccordionItem>
      ) : null}
    </Accordion>
  );
}
