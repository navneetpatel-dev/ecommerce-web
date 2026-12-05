"use client";

import { AlertTriangle, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";

interface VendorOnboardingStatusBannerProps {
  status: string;
  kycComplete?: boolean | null;
  rejectionReason?: string | null;
  suspensionReason?: string | null;
}

export function VendorOnboardingStatusBanner({
  status,
  kycComplete,
  rejectionReason,
  suspensionReason,
}: VendorOnboardingStatusBannerProps) {
  const isRejected = status === "REJECTED";
  const isSuspended = status === "SUSPENDED";
  const isDanger = isRejected || isSuspended;
  const isUnderReview = !isDanger && kycComplete === true;

  const Icon = isSuspended
    ? ShieldAlert
    : isRejected
      ? AlertTriangle
      : isUnderReview
        ? CheckCircle2
        : Clock;

  const title = isSuspended
    ? "Your store is currently suspended"
    : isRejected
      ? "Store application needs attention"
      : isUnderReview
        ? "Documents submitted — your store is under review"
        : "Store approval pending — complete your KYC";

  const body = isSuspended
    ? suspensionReason
      ? `Reason: ${suspensionReason}. Selling tools are locked while your store is suspended.`
      : "Selling tools are locked while your store is suspended. Review your store details or contact support."
    : isRejected
      ? rejectionReason
        ? `Reason: ${rejectionReason}. Update your details or re-upload the required KYC documents below for re-review.`
        : "Update your details or re-upload the required KYC documents below for re-review."
      : isUnderReview
        ? "Your store application and required KYC documents are under review by our team. Products, Orders, and Analytics will unlock automatically once approved."
        : "Upload all required KYC documents below so our team can review and approve your store. Products, Orders, and Analytics will unlock automatically once approved.";

  return (
    <div
      role="status"
      className={cn(
        "mb-6 flex items-start gap-3 rounded-lg border px-4 py-3.5 text-body-sm",
        isDanger
          ? "border-danger/30 bg-danger-subtle text-danger"
          : "border-brand/30 bg-brand-subtle/50 text-ink",
      )}
    >
      <Icon
        className={cn(
          "mt-0.5 h-5 w-5 shrink-0",
          isDanger ? "text-danger" : "text-brand",
        )}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="font-semibold">{title}</p>
        <p className={isDanger ? "text-danger/90" : "text-ink-muted"}>{body}</p>
      </div>
    </div>
  );
}
