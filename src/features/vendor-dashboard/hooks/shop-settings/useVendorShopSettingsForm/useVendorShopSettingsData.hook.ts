"use client";

import { useCallback, useEffect, useState } from "react";
import {
  vendorApi,
  type VendorPayoutFrequency,
  type VendorBankDetails,
} from "../../../api/overview/vendor.api";
import { LABELS } from "@/shared/constants/labels";
import type { VendorEntityType } from "@/shared/constants/statuses";

type ShopResponse = Awaited<ReturnType<typeof vendorApi.getMyShop>>;

export function useVendorShopSettingsData(targetVendorId?: string) {
  const [vendorId, setVendorId] = useState("");
  const [returnShippingFee, setReturnShippingFee] = useState<number | null>(
    null,
  );
  const [codEnabled, setCodEnabled] = useState(true);
  const [payoutFrequency, setPayoutFrequency] =
    useState<VendorPayoutFrequency | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [bannerUrl, setBannerUrl] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState("");
  const [vendorStatus, setVendorStatus] = useState<string | null>(null);
  const [entityType, setEntityType] = useState<VendorEntityType | null>(null);
  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [bankDetails, setBankDetails] = useState<VendorBankDetails | null>(
    null,
  );
  const [bankChangePending, setBankChangePending] = useState(false);
  const [savedAccountNumber, setSavedAccountNumber] = useState("");
  const [confirmAccountNumber, setConfirmAccountNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const applyShop = useCallback((shop: ShopResponse) => {
    setVendorStatus(shop.status ?? null);
    setReturnShippingFee(
      shop.returnShippingFee == null ? null : Number(shop.returnShippingFee),
    );
    setCodEnabled(shop.codEnabled !== false);
    setPayoutFrequency(shop.payoutFrequency ?? null);
    setLogoUrl(shop.logoUrl ?? null);
    setBannerUrl(shop.bannerUrl ?? null);
    setEntityType((shop.entityType as VendorEntityType | null) ?? null);
    setCategoryIds(shop.categoryIds ?? []);
    setBankDetails(shop.bankDetails ?? null);
    setBankChangePending(shop.bankChangePending === true);
    // A freshly loaded or saved account is its own confirmation until it is edited.
    setSavedAccountNumber(shop.bankDetails?.accountNumber ?? "");
    setConfirmAccountNumber(shop.bankDetails?.accountNumber ?? "");
  }, []);

  useEffect(() => {
    let active = true;
    const load = targetVendorId
      ? vendorApi.getShopById(targetVendorId)
      : vendorApi.getMyShop();
    load
      .then((shop) => {
        if (!active) return;
        setVendorId(shop.id);
        setBusinessName(shop.businessName);
        applyShop(shop);
      })
      .catch(() => {
        if (active) setLoadError(LABELS.couldNotLoadVendorShopSettings);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [applyShop, targetVendorId]);

  return {
    vendorId,
    businessName,
    vendorStatus,
    returnShippingFee,
    codEnabled,
    payoutFrequency,
    logoUrl,
    bannerUrl,
    entityType,
    categoryIds,
    bankDetails,
    bankChangePending,
    savedAccountNumber,
    confirmAccountNumber,
    loading,
    loadError,
    applyShop,
    setReturnShippingFee,
    setCodEnabled,
    setPayoutFrequency,
    setLogoUrl,
    setBannerUrl,
    setEntityType,
    setCategoryIds,
    setBankDetails,
    setConfirmAccountNumber,
  };
}
