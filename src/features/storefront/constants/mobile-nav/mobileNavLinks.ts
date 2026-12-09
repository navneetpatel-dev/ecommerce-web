import {
  Box,
  Gift,
  Grid2X2,
  Heart,
  MapPin,
  MessageCircle,
  Package,
  RotateCcw,
  Sparkles,
  Star,
  Store,
  UserRound,
  Wallet,
  CircleHelp,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { giftCardsLabels } from "@/shared/constants/labels/giftCards";
import { PATHS } from "@/shared/constants/paths/paths";

export interface MobileNavLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const SHOP_LINKS = [
  { href: PATHS.products, label: LABELS.allProducts, icon: Box },
  { href: PATHS.productsNewest, label: LABELS.newArrivals, icon: Sparkles },
  { href: PATHS.categories, label: LABELS.categories, icon: Grid2X2 },
  { href: PATHS.vendors, label: LABELS.vendors, icon: Store },
] as const satisfies readonly MobileNavLink[];

const TRACK_ORDER = {
  href: PATHS.orderTracking,
  label: LABELS.trackOrder,
  icon: MapPin,
} as const satisfies MobileNavLink;

export const GUEST_ORDER_LINKS = [TRACK_ORDER] as const;

export const CUSTOMER_ORDER_LINKS = [
  { href: PATHS.orders, label: LABELS.orders, icon: Package },
  TRACK_ORDER,
  { href: PATHS.myReturns, label: LABELS.returnsPageTitle, icon: RotateCcw },
  { href: PATHS.wishlist, label: LABELS.wishlist, icon: Heart },
] as const satisfies readonly MobileNavLink[];

export const CUSTOMER_ACCOUNT_LINKS = [
  { href: PATHS.profile, label: LABELS.profile, icon: UserRound },
  { href: PATHS.reviews, label: LABELS.reviews, icon: Star },
  {
    href: PATHS.myQuestions,
    label: LABELS.accountMenuQuestions,
    icon: MessageCircle,
  },
  {
    href: PATHS.myAnswers,
    label: LABELS.accountMenuAnswers,
    icon: MessagesSquare,
  },
] as const satisfies readonly MobileNavLink[];

export const CUSTOMER_MONEY_LINKS = [
  { href: PATHS.wallet, label: LABELS.wallet, icon: Wallet },
  { href: PATHS.giftCards, label: giftCardsLabels.giftCards, icon: Gift },
] as const satisfies readonly MobileNavLink[];

export const CUSTOMER_HELP_LINKS = [
  { href: PATHS.help, label: LABELS.help, icon: CircleHelp },
] as const satisfies readonly MobileNavLink[];
