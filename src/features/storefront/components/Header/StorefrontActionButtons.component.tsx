"use client";

import Link from "next/link";
import { Heart, Search, ShoppingCart } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";
import { Button } from "@/shared/components/ui/button";
import {
  CartCountBadge,
  IconBadgeAnchor,
} from "@/shared/components/badges/CartCountBadge.component";
import { WalletIcon } from "@/shared/components/display/WalletIcon.component";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";
import {
  formatPoints,
  formatPointsHeaderBadge,
} from "@/shared/utils/formatting/formatPoints";
import {
  HEADER_ICON_BTN,
  HEADER_INK_TONE,
  HEADER_WALLET_BTN,
} from "../../utils/header/headerShared";
import {
  HeaderSearchButtonSkeleton,
  StorefrontActionButtonsSkeleton,
} from "./HeaderActionSkeletons.component";
import { headerStyles } from "../../styles/header/header.styles";

interface StorefrontActionButtonsProps {
  cartItemCount: number;
  wishlistItemCount: number;
  /** Null when the balance is unknown; the badge is hidden rather than showing 0. */
  walletBalance: number | null;
  /** Session or badge counts still resolving — show placeholders, not zeroes. */
  isLoading?: boolean;
  /** Session itself unresolved, so even the count-free search trigger is unknown. */
  navLoading?: boolean;
  onOpenCart: () => void;
  mobileSearchOpen?: boolean;
  onOpenMobileSearch: () => void;
  onCloseMobileSearch?: () => void;
}

export function StorefrontActionButtons({
  cartItemCount,
  wishlistItemCount,
  walletBalance,
  isLoading = false,
  navLoading = false,
  onOpenCart,
  mobileSearchOpen = false,
  onOpenMobileSearch,
  onCloseMobileSearch,
}: StorefrontActionButtonsProps) {
  const walletAriaLabel =
    walletBalance == null
      ? LABELS.walletBalance
      : `${LABELS.walletBalance}, ${formatPoints(walletBalance)}`;

  return (
    <>
      {navLoading ? (
        <HeaderSearchButtonSkeleton />
      ) : (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={mobileSearchOpen ? onCloseMobileSearch : onOpenMobileSearch}
          className={cn(
            "md:hidden",
            HEADER_ICON_BTN,
            mobileSearchOpen && headerStyles.activeSearchButton,
          )}
          aria-label={LABELS.search}
          aria-expanded={mobileSearchOpen}
        >
          <Search size={20} className={HEADER_INK_TONE} />
        </Button>
      )}

      {isLoading ? (
        <StorefrontActionButtonsSkeleton />
      ) : (
        <>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onOpenCart}
            className={cn("hidden lg:inline-flex", HEADER_ICON_BTN)}
            aria-label={
              cartItemCount > 0
                ? `${LABELS.cart}, ${cartItemCount}`
                : LABELS.cart
            }
          >
            <IconBadgeAnchor>
              <ShoppingCart size={20} className={HEADER_INK_TONE} />
              <CartCountBadge count={cartItemCount} placement="header" />
            </IconBadgeAnchor>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            asChild
            className={cn("hidden lg:inline-flex", HEADER_ICON_BTN)}
          >
            <Link
              href={PATHS.wishlist}
              aria-label={
                wishlistItemCount > 0
                  ? `${LABELS.wishlist}, ${wishlistItemCount}`
                  : LABELS.wishlist
              }
            >
              <IconBadgeAnchor>
                <Heart size={20} className={HEADER_INK_TONE} />
                <CartCountBadge count={wishlistItemCount} placement="header" />
              </IconBadgeAnchor>
            </Link>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            asChild
            className={cn(HEADER_ICON_BTN, HEADER_WALLET_BTN)}
          >
            <Link href={PATHS.wallet} aria-label={walletAriaLabel}>
              <IconBadgeAnchor>
                <WalletIcon size={20} className={HEADER_INK_TONE} />
                {walletBalance != null ? (
                  <CartCountBadge
                    count={walletBalance}
                    label={formatPointsHeaderBadge(walletBalance)}
                    alwaysShow
                    placement="header"
                  />
                ) : null}
              </IconBadgeAnchor>
            </Link>
          </Button>
        </>
      )}
    </>
  );
}
