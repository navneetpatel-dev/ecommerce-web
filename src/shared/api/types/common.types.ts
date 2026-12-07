import type { RoleName } from "@/shared/constants/labels";

export type { RoleName };

export interface CurrentUser {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  role: RoleName;
  status?: string | null;
  permissions?: string[];
  vendorId: string | null;
  vendorStatus?: string | null;
  emailVerified: boolean;
  mustChangePassword?: boolean;
  inviteRevokedAt?: string | null;
  hasPassword?: boolean;
  hasGoogleAccount?: boolean;
  lastInvite?: {
    type: string;
    status: string;
    errorCategory?: string | null;
    sentAt: string | null;
    createdAt: string;
  } | null;
  emailMarketingConsent?: boolean;
  avatarUrl?: string | null;
  createdBy?: string | null;
  createdByUser?: { id: string; name: string; email: string } | null;
  createdAt?: string;
  /** Admin views only: why an account is blocked or restricted, and when it was last used. */
  blockedReason?: string | null;
  blockedAt?: string | null;
  blockedUntil?: string | null;
  lastLoginAt?: string | null;
  restrictedAt?: string | null;
  restrictedReason?: string | null;
  anonymizedAt?: string | null;
  /** Set only when this session is an admin impersonating this user (their id). */
  impersonatedBy?: string | null;
}

export interface AuthSession {
  id: string;
  family: string;
  userAgent: string | null;
  ipAddress: string | null;
  createdAt: string;
  lastUsedAt: string;
  isCurrent: boolean;
}

export interface Address {
  id: string;
  userId: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  country: string;
  pincode: string;
  /** Who receives the parcel (B-37); older rows were filled from the account holder. */
  recipientName?: string | null;
  recipientPhone?: string | null;
  isDefault: boolean;
  deliveryInstructions?: string | null;
  /** Device-captured GPS fix at save time. */
  lat?: number | null;
  lng?: number | null;
}

/** Writable address payload (create/update) — shared because AddressFormDialog is generic. */
export type AddressInput = Omit<Address, "id" | "userId">;

export interface PlatformSettings {
  defaultCommissionRate: number;
  tcsRatePercent: number;
  tdsRatePercent: number;
  autoApproveProducts: boolean;
  defaultReturnWindow: number;
  payoutCycle: string;
  freeShippingThreshold: number;
  supportEmail: string;
  supportHours: string;
}

export interface PromoBanner {
  id: string;
  title: string;
  imageUrl: string;
  linkType: "PRODUCT" | "CATEGORY" | "VENDOR" | "URL";
  linkTargetId: string | null;
  linkUrl: string | null;
  linkSlug?: string | null;
  /** Category banners: the full `a/b/c` path of the category page. */
  linkPath?: string | null;
  linkTargetName?: string | null;
  linkTargetUnavailable?: boolean;
  startDate: string | null;
  endDate: string | null;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  priority: number;
  createdAt?: string;
  updatedAt?: string;
}
