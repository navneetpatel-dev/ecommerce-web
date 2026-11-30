"use client";

import { useCallback, useEffect, useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import {
  PROMO_BANNER_LINK_TYPE,
  PROMO_BANNER_STATUS,
} from "@/shared/constants/statuses";
import type { PromoBanner } from "@/shared/api/types";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { homepageAdminApi } from "../../../api/promo-banners/homepage.api";
import { usePromoBannerCreateForm } from "./usePromoBannerCreateForm.hook";
import { usePromoBannerEdit } from "./usePromoBannerEdit.hook";

/** List + create/delete/activate flows; inline editing has its own hook. */
export function usePromoBanners() {
  const createForm = usePromoBannerCreateForm();

  const [banners, setBanners] = useState<PromoBanner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [createSaving, setCreateSaving] = useState(false);
  const [activationTarget, setActivationTarget] = useState<PromoBanner | null>(
    null,
  );
  const [activationError, setActivationError] = useState<string | null>(null);
  const [activatingId, setActivatingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PromoBanner | null>(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const toggleCreateOpen = useCallback(() => {
    setIsCreateOpen((prev) => !prev);
  }, []);

  const load = useCallback(() => {
    return homepageAdminApi
      .listBanners()
      .then((rows) => {
        setBanners(rows);
        setError(null);
      })
      .catch((err) => {
        setError(getApiErrorMessage(err, LABELS.couldNotLoadPromoBanners));
        setBanners([]);
      })
      .finally(() => setLoading(false));
  }, []);

  // Action refreshes flip the loading state; the mount call relies on the
  // initial `true` so `load` itself never setState-synchronously.
  const reload = async () => {
    setLoading(true);
    await load();
  };

  useEffect(() => {
    void load();
  }, [load]);

  const onCreate = async () => {
    if (!createForm.canSubmit || !createForm.imageUrl) return;
    setCreateSaving(true);
    setMessage(null);
    try {
      await homepageAdminApi.createBanner({
        title: createForm.title.trim(),
        imageUrl: createForm.imageUrl,
        linkType: createForm.linkType,
        linkTargetId:
          createForm.linkType === PROMO_BANNER_LINK_TYPE.URL
            ? null
            : createForm.linkTargetId.trim(),
        linkUrl:
          createForm.linkType === PROMO_BANNER_LINK_TYPE.URL
            ? createForm.linkUrl.trim()
            : null,
        status: createForm.status,
        priority: Number(createForm.priority) || 0,
      });
      setMessage(LABELS.promoBannerSaved);
      createForm.resetForm();
      setIsCreateOpen(false);
      await reload();
    } catch (err) {
      setMessage(getApiErrorMessage(err, LABELS.couldNotSavePromoBanner));
    } finally {
      setCreateSaving(false);
    }
  };

  const requestDelete = (banner: PromoBanner) => {
    setDeleteTarget(banner);
  };

  const cancelDelete = () => {
    setDeleteTarget(null);
  };

  const handleDeleteOpenChange = (open: boolean) => {
    if (!open) cancelDelete();
  };

  const runDelete = async (banner: PromoBanner) => {
    setMessage(null);
    try {
      await homepageAdminApi.deleteBanner(banner.id);
      setMessage(LABELS.promoBannerDeleted);
      setDeleteTarget(null);
      await reload();
    } catch (err) {
      setMessage(getApiErrorMessage(err, LABELS.couldNotSavePromoBanner));
    }
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    void runDelete(deleteTarget);
  };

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

  const edit = usePromoBannerEdit({ onSaved: load, onMessage: setMessage });

  return {
    ...createForm,
    banners,
    loading,
    error,
    message,
    isCreateOpen,
    setIsCreateOpen,
    toggleCreateOpen,
    saving: createSaving || edit.saving,
    editingId: edit.editingId,
    editTitle: edit.editTitle,
    setEditTitle: edit.setEditTitle,
    editImageUrl: edit.editImageUrl,
    setEditImageUrl: edit.setEditImageUrl,
    editStatus: edit.editStatus,
    setEditStatus: edit.setEditStatus,
    editPriority: edit.editPriority,
    setEditPriority: edit.setEditPriority,
    onCreate,
    deleteTarget,
    requestDelete,
    cancelDelete,
    handleDeleteOpenChange,
    confirmDelete,
    activationTarget,
    activationError,
    requestActivation,
    cancelActivation,
    handleActivationOpenChange,
    confirmActivation,
    activatingId,
    startEdit: edit.startEdit,
    cancelEdit: edit.cancelEdit,
    onSaveEdit: edit.onSaveEdit,
  };
}
