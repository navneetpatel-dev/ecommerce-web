import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, LayoutGrid, ShoppingCart, UserRound } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { Button } from "@/shared/components/ui/button";
import {
  CartCountBadge,
  IconBadgeAnchor,
} from "@/shared/components/badges/CartCountBadge.component";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { PATHS } from "@/shared/constants/paths/paths";
import { SHOPPER_MENU_GROUPS } from "@/shared/constants/navigation/accountMenuGroups";
import { LABELS } from "@/shared/constants/labels";
import type { CurrentUser } from "@/shared/api/types";

import { mobileTabBarStyles } from "../../styles/layout/layout.styles";

const profileDestinations = [
  PATHS.profile,
  PATHS.giftCards,
  ...SHOPPER_MENU_GROUPS.flatMap((group) =>
    group.links.map(({ href }) => href),
  ),
];

interface MobileTabBarProps {
  currentUser: CurrentUser | null;
  onOpenCart: () => void;
  cartItemCount?: number;
  wishlistItemCount?: number;
  /** Session or cart count still resolving — placeholders instead of a 0 badge. */
  isLoading?: boolean;
}

export function MobileTabBar({
  currentUser,
  onOpenCart,
  cartItemCount = 0,
  wishlistItemCount = 0,
  isLoading = false,
}: MobileTabBarProps) {
  // usePathname can be null outside a mounted router (e.g. isolated renders).
  const pathname = usePathname() ?? "";
  const isHomeActive = pathname === PATHS.home;
  const isCategoriesActive = pathname.startsWith(PATHS.categories);
  const isWishlistActive = pathname.startsWith(PATHS.wishlist);
  const isAccountActive =
    Boolean(currentUser) &&
    !isWishlistActive &&
    profileDestinations.some(
      (destination) =>
        pathname === destination || pathname.startsWith(`${destination}/`),
    );

  return (
    <nav
      aria-label={LABELS.bottomNavigation}
      className={mobileTabBarStyles.nav}
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <Link
        href={PATHS.home}
        aria-current={isHomeActive ? "page" : undefined}
        className={cn(
          mobileTabBarStyles.tabItem,
          isHomeActive && mobileTabBarStyles.tabItemActive,
        )}
      >
        <Home size={20} />
        <span className={mobileTabBarStyles.textLabel}>{LABELS.home}</span>
      </Link>
      <Link
        href={PATHS.categories}
        aria-current={isCategoriesActive ? "page" : undefined}
        className={cn(
          mobileTabBarStyles.tabItem,
          isCategoriesActive && mobileTabBarStyles.tabItemActive,
        )}
      >
        <LayoutGrid size={20} />
        <span className={mobileTabBarStyles.textLabel}>
          {LABELS.categories}
        </span>
      </Link>
      {isLoading ? (
        <div className={mobileTabBarStyles.tabItem} aria-hidden>
          <Skeleton className={mobileTabBarStyles.skeletonIcon} />
          <Skeleton className={mobileTabBarStyles.skeletonLabelW8} />
        </div>
      ) : (
        <Link
          href={PATHS.wishlist}
          aria-current={isWishlistActive ? "page" : undefined}
          aria-label={
            wishlistItemCount > 0
              ? `${LABELS.wishlist}, ${wishlistItemCount}`
              : LABELS.wishlist
          }
          className={cn(
            mobileTabBarStyles.tabItem,
            isWishlistActive && mobileTabBarStyles.tabItemActive,
          )}
        >
          <IconBadgeAnchor variant="tab">
            <Heart size={20} />
            <CartCountBadge
              count={wishlistItemCount}
              size="sm"
              placement="tab"
            />
          </IconBadgeAnchor>
          <span className={mobileTabBarStyles.textLabel}>
            {LABELS.wishlist}
          </span>
        </Link>
      )}
      {isLoading ? (
        <div className={mobileTabBarStyles.tabItem} aria-hidden>
          <Skeleton className={mobileTabBarStyles.skeletonIcon} />
          <Skeleton className={mobileTabBarStyles.skeletonLabelW6} />
        </div>
      ) : (
        <Button
          type="button"
          variant="ghost"
          onClick={onOpenCart}
          className={mobileTabBarStyles.cartButton}
          aria-label={
            cartItemCount > 0 ? `${LABELS.cart}, ${cartItemCount}` : LABELS.cart
          }
        >
          <IconBadgeAnchor variant="tab">
            <ShoppingCart size={20} />
            <CartCountBadge count={cartItemCount} size="sm" placement="tab" />
          </IconBadgeAnchor>
          <span className={mobileTabBarStyles.textLabelNormal}>
            {LABELS.cart}
          </span>
        </Button>
      )}
      {isLoading ? (
        <div className={mobileTabBarStyles.tabItem} aria-hidden>
          <Skeleton className={mobileTabBarStyles.profileAvatarSkeleton} />
        </div>
      ) : (
        <Link
          href={currentUser ? PATHS.profile : PATHS.login}
          aria-label={currentUser ? LABELS.profile : LABELS.logIn}
          aria-current={isAccountActive ? "page" : undefined}
          className={cn(
            mobileTabBarStyles.tabItem,
            isAccountActive && mobileTabBarStyles.tabItemActive,
          )}
        >
          <Avatar
            className={cn(
              mobileTabBarStyles.profileAvatar,
              isAccountActive && mobileTabBarStyles.profileAvatarActive,
            )}
          >
            <AvatarImage
              src={currentUser?.avatarUrl ?? undefined}
              alt=""
              className={mobileTabBarStyles.profileAvatarImage}
            />
            <AvatarFallback
              className={mobileTabBarStyles.profileAvatarFallback}
            >
              <UserRound size={16} strokeWidth={1.8} aria-hidden />
            </AvatarFallback>
          </Avatar>
        </Link>
      )}
    </nav>
  );
}
