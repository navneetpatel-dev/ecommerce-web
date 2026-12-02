import { ExternalLink, ImageIcon } from "lucide-react";
import type { DataTableColumn } from "@/shared/components/DataTable";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { Badge } from "@/shared/components/ui/badge";
import { LABELS } from "@/shared/constants/labels";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { resolvePromoBannerHref } from "@/features/home";
import type { PromoBanner } from "@/shared/api/types";

function BannerTitleCell({ banner }: { banner: PromoBanner }) {
  const subtitle =
    banner.linkTargetName ?? banner.linkUrl ?? banner.linkSlug ?? null;
  const href = resolvePromoBannerHref(banner);
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded border border-line bg-paper">
        {banner.imageUrl ? (
          <a
            href={banner.imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            aria-label={LABELS.openInNewTab}
            title={LABELS.openInNewTab}
            className="block h-full w-full cursor-zoom-in"
          >
            <SafeImage
              src={banner.imageUrl}
              alt={banner.title}
              fill
              sizes="64px"
              className="object-cover"
              unoptimized
            />
          </a>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink-muted">
            <ImageIcon className="size-4 opacity-50" aria-hidden />
          </div>
        )}
      </div>
      <div className="min-w-0">
        <p className="truncate font-medium text-ink">{banner.title}</p>
        {subtitle ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="inline-flex max-w-full items-center gap-1 truncate text-caption text-brand hover:underline"
          >
            <span className="truncate">{subtitle}</span>
            <ExternalLink className="size-3 shrink-0" aria-hidden />
          </a>
        ) : null}
      </div>
    </div>
  );
}

function BannerStatusBadge({ status }: { status: PromoBanner["status"] }) {
  const variant =
    status === "ACTIVE"
      ? "success"
      : status === "DRAFT"
        ? "secondary"
        : "outline";
  return <Badge variant={variant}>{formatStatusLabel(status)}</Badge>;
}

function formatSchedule(banner: PromoBanner): string {
  if (!banner.startDate && !banner.endDate) return "Always";
  const start = banner.startDate ? formatDate(banner.startDate) : "—";
  const end = banner.endDate ? formatDate(banner.endDate) : "Ongoing";
  return `${start} – ${end}`;
}

export function buildPromoBannerColumns(): DataTableColumn<PromoBanner>[] {
  return [
    {
      id: "title",
      header: LABELS.promoBannerTitle,
      accessor: "title",
      cell: (row) => <BannerTitleCell banner={row} />,
    },
    {
      id: "status",
      header: LABELS.status,
      accessor: "status",
      cell: (row) => <BannerStatusBadge status={row.status} />,
    },
    {
      id: "linkType",
      header: "Link Type",
      accessor: "linkType",
      cell: (row) => formatStatusLabel(row.linkType),
    },
    {
      id: "schedule",
      header: "Schedule",
      accessor: "startDate",
      cell: (row) => (
        <span className="text-body-sm text-ink-muted">
          {formatSchedule(row)}
        </span>
      ),
    },
    {
      id: "priority",
      header: "Priority",
      accessor: "priority",
      cell: (row) => (
        <span className="tabular-nums font-medium">{row.priority}</span>
      ),
    },
  ];
}
