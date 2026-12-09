"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { cn } from "@/shared/utils/dom/cn";
import {
  CartCountBadge,
  IconBadgeAnchor,
} from "@/shared/components/badges/CartCountBadge.component";
import { inAppNotificationsBellStyles as styles } from "./inAppNotificationsBell.styles";

export interface InAppNotificationItem {
  id: string;
  title: string;
  message: string;
  ctaLabel: string | null;
  ctaUrl: string | null;
  isRead: boolean;
  createdAt: string;
}

type Inbox = { items: InAppNotificationItem[]; unreadCount: number };

const fetchInbox = () => apiClient.get<Inbox>(API.notifications.inApp);
const ignoreFailure = () => undefined;

export function InAppNotificationsBell() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const [items, setItems] = useState<InAppNotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const show = useCallback((inbox: Inbox) => {
    setItems(inbox.items ?? []);
    setUnreadCount(inbox.unreadCount ?? 0);
  }, []);
  // A failed refresh keeps what is shown; the next one tries again.
  const load = useCallback(
    () => fetchInbox().then(show).catch(ignoreFailure),
    [show],
  );

  useEffect(() => {
    void fetchInbox().then(show).catch(ignoreFailure);
  }, [show]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const markRead = async (id: string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, isRead: true } : it)),
    );
    setUnreadCount((c) => Math.max(0, c - 1));
    try {
      await apiClient.patch(API.notifications.inAppRead(id), {});
    } catch {
      void load();
    }
  };

  const markAllRead = async () => {
    setItems((prev) => prev.map((it) => ({ ...it, isRead: true })));
    setUnreadCount(0);
    try {
      await apiClient.post(API.notifications.inAppReadAll, {});
    } catch {
      void load();
    }
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <button
        type="button"
        onClick={() => {
          setOpen((p) => !p);
          void load();
        }}
        aria-label="Notifications"
        aria-expanded={open}
        aria-controls={panelId}
        className={styles.trigger}
      >
        <IconBadgeAnchor>
          <Bell className="size-5" aria-hidden="true" />
          <CartCountBadge
            count={unreadCount}
            label={unreadCount > 9 ? "9+" : undefined}
          />
        </IconBadgeAnchor>
      </button>

      <div
        id={panelId}
        aria-hidden={!open}
        inert={!open}
        className={cn(styles.panel, !open && styles.panelClosed)}
      >
        <div className={styles.panelHeader}>
          <span className="text-body-sm font-semibold text-ink">
            Notifications
          </span>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllRead}
              className={styles.markAll}
            >
              <CheckCheck className="size-3.5" aria-hidden="true" />
              Mark all read
            </button>
          )}
        </div>

        <div className={styles.list}>
          {items.length === 0 ? (
            <p className="px-4 py-8 text-center text-caption text-ink-muted">
              No notifications yet.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className={cn(
                  "px-4 py-3 space-y-1 transition-colors hover:bg-surface-muted/50",
                  !item.isRead && "bg-brand/5",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className={styles.itemTitle}>{item.title}</p>
                  {!item.isRead && (
                    <button
                      type="button"
                      onClick={() => void markRead(item.id)}
                      aria-label="Mark as read"
                      title="Mark as read"
                      className={styles.markRead}
                    />
                  )}
                </div>
                <p className={styles.message}>{item.message}</p>
                <div className={styles.itemFooter}>
                  <span className={styles.date}>
                    {formatDateTime(item.createdAt)}
                  </span>
                  {item.ctaUrl && (
                    <Link
                      href={item.ctaUrl}
                      onClick={() => {
                        if (!item.isRead) void markRead(item.id);
                        setOpen(false);
                      }}
                      className={styles.link}
                    >
                      {item.ctaLabel || "View"} →
                    </Link>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
