"use client";

import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { ExportJobsList } from "@/shared/components/exports/ExportJobsList.component";
import {
  useAdminVendorActivity,
  type SellerNotice,
} from "../../hooks/vendors/useAdminVendorActivity.hook";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

function sellerNoticeHref(url: string | null, vendorId: string): string | null {
  if (!url?.startsWith("/") || url.startsWith("//") || url.includes("\\"))
    return null;
  const vendorRoot = `/admin/vendors/${encodeURIComponent(vendorId)}`;
  const routes = [
    ["/vendor/dashboard/products", "/admin/products"],
    ["/vendor/dashboard/inventory", "/admin/inventory"],
    ["/vendor/dashboard/orders", `${vendorRoot}/orders`],
    ["/vendor/dashboard/returns", "/admin/returns"],
    ["/vendor/dashboard/coupons", "/admin/coupons"],
    ["/vendor/dashboard/support-tickets", "/admin/support-tickets"],
    ["/vendor/dashboard/bug-reports", "/admin/bug-reports"],
    ["/vendor/dashboard/shop-settings", `${vendorRoot}/shop-settings`],
  ] as const;
  const route = routes.find(
    ([prefix]) =>
      url === prefix ||
      (url.startsWith(prefix) &&
        ["/", "?", "#"].includes(url.charAt(prefix.length))),
  );
  if (route) return route[1] + url.slice(route[0].length);
  return url.startsWith("/vendor/dashboard") ? `${vendorRoot}/workspace` : url;
}

function SellerNoticeList({
  notices,
  markRead,
  vendorId,
}: {
  notices: SellerNotice[];
  markRead: (id: string) => void;
  vendorId: string;
}) {
  return (
    <ul className={styles.pageStack}>
      {notices.map((notice) => (
        <SellerNoticeRow
          key={notice.id}
          notice={notice}
          markRead={markRead}
          vendorId={vendorId}
        />
      ))}
    </ul>
  );
}

function SellerNoticeRow({
  notice,
  markRead,
  vendorId,
}: {
  notice: SellerNotice;
  markRead: (id: string) => void;
  vendorId: string;
}) {
  const acknowledge = () => markRead(notice.id);
  const safeLink = sellerNoticeHref(notice.ctaUrl, vendorId);
  return (
    <li>
      <h3>{notice.title}</h3>
      <p>{notice.message}</p>
      {safeLink && notice.ctaLabel ? (
        <Link href={safeLink} onClick={notice.isRead ? undefined : acknowledge}>
          {notice.ctaLabel}
        </Link>
      ) : null}
      {!notice.isRead ? (
        <Button variant="outline" size="sm" type="button" onClick={acknowledge}>
          Mark as read
        </Button>
      ) : null}
    </li>
  );
}

export function AdminVendorActivity({ vendorId }: { vendorId: string }) {
  const activity = useAdminVendorActivity(vendorId);
  return (
    <div className={styles.pageStack}>
      {activity.canReadExports ? (
        <section>
          <h2>Seller exports</h2>
          {activity.exportError ? (
            <p role="alert">Could not load seller exports.</p>
          ) : null}
          <ExportJobsList
            jobs={activity.jobs}
            onDismiss={activity.acknowledge}
            onDownload={activity.download}
            onCancel={activity.cancel}
          />
        </section>
      ) : null}
      <section>
        <h2>Seller notifications</h2>
        {activity.noticeError ? (
          <p role="alert">Could not load seller notifications.</p>
        ) : null}
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!activity.unread}
          onClick={activity.markAllRead}
        >
          Mark all as read
        </Button>
        <SellerNoticeList
          notices={activity.notices}
          vendorId={vendorId}
          markRead={activity.markRead}
        />
      </section>
    </div>
  );
}
