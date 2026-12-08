"use client";

import { MobileTabBar } from "@/shared/components/layout/MobileTabBar.component";
import type { Category, CurrentUser } from "@/shared/api/types";
import { MobileNavDrawer } from "../mobile-nav/MobileNavDrawer.component";

interface MobileOverlaysProps {
  currentUser: CurrentUser | null;
  categories: Category[];
  mobileNavOpen: boolean;
  cartItemCount: number;
  wishlistItemCount: number;
  /** Session or cart count still resolving. */
  isLoading?: boolean;
  onCloseMobileNav: () => void;
  onOpenCart: () => void;
}

export function MobileOverlays({
  currentUser,
  categories,
  mobileNavOpen,
  cartItemCount,
  wishlistItemCount,
  isLoading = false,
  onCloseMobileNav,
  onOpenCart,
}: MobileOverlaysProps) {
  return (
    <>
      <MobileNavDrawer
        open={mobileNavOpen}
        onClose={onCloseMobileNav}
        currentUser={currentUser}
        categories={categories}
      />
      <MobileTabBar
        currentUser={currentUser}
        onOpenCart={onOpenCart}
        cartItemCount={cartItemCount}
        wishlistItemCount={wishlistItemCount}
        isLoading={isLoading}
      />
    </>
  );
}
