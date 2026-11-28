"use client";

import { useMemo, useState, type FormEvent, type MouseEvent } from "react";
import { useStoredValue } from "../ui/useStoredValue.hook";
import type { SavedFilterViewItem } from "../../types/filters/savedFilterViews.types";

interface UseSavedFilterViewsParams {
  storageKey: string;
  currentValues: Record<string, unknown>;
  onShare?: (url: string) => void;
}

function parseViews(stored: string | null): SavedFilterViewItem[] {
  if (!stored) return [];
  try {
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? (parsed as SavedFilterViewItem[]) : [];
  } catch {
    return [];
  }
}

/** Named filter sets kept on this device, and a link to the current filters. */
export function useSavedFilterViews({
  storageKey,
  currentValues,
  onShare,
}: UseSavedFilterViewsParams) {
  const [isSaving, setIsSaving] = useState(false);
  const [newViewName, setNewViewName] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  const [stored, store] = useStoredValue(`saved-filter-views:${storageKey}`);
  const views = useMemo(() => parseViews(stored), [stored]);

  const saveToStorage = (updatedViews: SavedFilterViewItem[]) => {
    store(JSON.stringify(updatedViews));
  };

  const handleSaveCurrentView = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newViewName.trim();
    if (!trimmed) return;

    const newView: SavedFilterViewItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmed,
      values: { ...currentValues },
      createdAt: Date.now(),
    };

    const updated = [...views, newView];
    saveToStorage(updated);
    setNewViewName("");
    setIsSaving(false);
  };

  const handleDeleteView = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    const updated = views.filter((v) => v.id !== id);
    saveToStorage(updated);
  };

  const handleShareView = async () => {
    if (typeof window === "undefined") return;
    try {
      const url = new URL(window.location.href);
      Object.entries(currentValues).forEach(([key, val]) => {
        if (val !== "" && val !== undefined && val !== null) {
          url.searchParams.set(key, String(val));
        } else {
          url.searchParams.delete(key);
        }
      });
      const shareableUrl = url.toString();

      if (onShare) {
        onShare(shareableUrl);
      } else if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareableUrl);
      }
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Storage or clipboard unavailable
    }
  };

  return {
    views,
    isSaving,
    setIsSaving,
    newViewName,
    setNewViewName,
    copiedLink,
    handleSaveCurrentView,
    handleDeleteView,
    handleShareView,
  };
}
