"use client";
import { useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import {
  PROMO_BANNER_STATUS,
  type PromoBannerStatus,
} from "@/shared/constants/statuses";
import type { PromoBanner } from "@/shared/api/types";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { homepageAdminApi } from "../../../api/promo-banners/homepage.api";
export function usePromoBannerStatusActions(
  load: () => Promise<void>,
  setMessage: (message: string | null) => void,
) {
  const [activationTarget, setActivationTarget] = useState<PromoBanner | null>(
    null,
  );
  const [activationError, setActivationError] = useState<string | null>(null);
  const [activatingId, setActivatingId] = useState<string | null>(null);
  const [statusTarget, setStatusTarget] = useState<{
    banner: PromoBanner;
    status: PromoBannerStatus;
  } | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);
  const requestActivation = (banner: PromoBanner) => {
    setActivationError(null);
    setActivationTarget(banner);
  };

  const cancelActivation = () => {
    if (activatingId) return;
    setActivationTarget(null);
  };

  const handleActivationOpenChange = (open: boolean) => {
    if (!open) cancelActivation();
  };

  const confirmActivation = async () => {
    if (!activationTarget || activatingId) return;
    setMessage(null);
    setActivationError(null);
    setActivatingId(activationTarget.id);
    try {
      await homepageAdminApi.updateBanner(activationTarget.id, {
        status: PROMO_BANNER_STATUS.ACTIVE,
      });
      setMessage(LABELS.promoBannerSaved);
      setActivationTarget(null);
      await load();
    } catch (err) {
      setActivationError(
        getApiErrorMessage(err, LABELS.couldNotActivatePromoBanner),
      );
    } finally {
      setActivatingId(null);
    }
  };

  const requestStatusChange = (
    banner: PromoBanner,
    status: PromoBannerStatus,
  ) => {
    setStatusError(null);
    setStatusTarget({ banner, status });
  };

  const cancelStatusChange = () => {
    if (statusUpdatingId) return;
    setStatusTarget(null);
  };

  const handleStatusOpenChange = (open: boolean) => {
    if (!open) cancelStatusChange();
  };

  const confirmStatusChange = async () => {
    if (!statusTarget || statusUpdatingId) return;
    setMessage(null);
    setStatusError(null);
    setStatusUpdatingId(statusTarget.banner.id);
    try {
      await homepageAdminApi.updateBanner(statusTarget.banner.id, {
        status: statusTarget.status,
      });
      setMessage(LABELS.promoBannerSaved);
      setStatusTarget(null);
      await load();
    } catch (err) {
      setStatusError(getApiErrorMessage(err, LABELS.couldNotSavePromoBanner));
    } finally {
      setStatusUpdatingId(null);
    }
  };

  return {
    activationTarget,
    activationError,
    activatingId,
    requestActivation,
    cancelActivation,
    handleActivationOpenChange,
    confirmActivation,
    statusTarget,
    statusError,
    statusUpdatingId,
    requestStatusChange,
    cancelStatusChange,
    handleStatusOpenChange,
    confirmStatusChange,
  };
}
