import {
  Activity,
  KeyRound,
  LogIn,
  LogOut,
  Mail,
  ShieldAlert,
  ShoppingBag,
  StickyNote,
  Tag,
  UserPlus,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import {
  formatDateTime,
  formatTime,
} from "@/shared/utils/formatting/formatDate";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { cn } from "@/shared/utils/dom/cn";
import { adminActivityStyles as styles } from "../../../styles/controls/adminActivity.styles";
import { describeActivity } from "../../../utils/controls/describeActivity";
import type { ActivityEntry } from "../../../types/controls/adminControls.types";
import { AdminActivityDetails } from "./AdminActivityDetails.component";

const copy = adminControlsLabels.activity;

type ActivityTone = "brand" | "info" | "success" | "warning" | "danger";

function activityMeta(action: string): {
  icon: LucideIcon;
  tone: ActivityTone;
} {
  if (
    action.includes("RESTRICT") ||
    action.includes("BLOCK") ||
    action.includes("SUSPEND") ||
    action.includes("BAN") ||
    action.includes("STRIKE") ||
    action.includes("DELETED") ||
    action.includes("REJECT") ||
    action.includes("CANCELLED")
  ) {
    return {
      icon: ShieldAlert,
      tone: "danger",
    };
  }
  if (action.includes("CREATED")) return { icon: UserPlus, tone: "success" };
  if (
    action.includes("VERIFIED") ||
    action.includes("APPROVED") ||
    action.includes("UNBLOCK") ||
    action.includes("UNRESTRICT")
  ) {
    return { icon: UserPlus, tone: "success" };
  }
  if (action.includes("WALLET_ADMIN_CREDIT"))
    return { icon: Wallet, tone: "success" };
  if (action.includes("WALLET") || action.includes("PAYOUT"))
    return { icon: Wallet, tone: "info" };
  if (action.includes("IMPERSONATION") || action.includes("LOGIN"))
    return { icon: LogIn, tone: "warning" };
  if (action.includes("PASSWORD")) return { icon: KeyRound, tone: "warning" };
  if (action.includes("LOGOUT") || action.includes("SESSION"))
    return { icon: LogOut, tone: "warning" };
  if (action.includes("NOTE")) return { icon: StickyNote, tone: "brand" };
  if (action.includes("TAG")) return { icon: Tag, tone: "brand" };
  if (action.includes("MESSAGE")) return { icon: Mail, tone: "info" };
  if (action.includes("ORDER") || action.includes("CART"))
    return { icon: ShoppingBag, tone: "info" };
  return { icon: Activity, tone: "brand" };
}

export function AdminActivityItem({ entry }: { entry: ActivityEntry }) {
  const view = describeActivity(entry);
  const { icon: Icon, tone } = activityMeta(entry.action);
  const badgeClass =
    view.badge?.tone === "positive"
      ? styles.badgePositive
      : view.badge?.tone === "negative"
        ? styles.badgeNegative
        : styles.badgeNeutral;
  return (
    <li className={styles.item}>
      <span className={styles.rail} aria-hidden>
        <span className={cn(styles.iconWrap, styles.iconTone[tone])}>
          <Icon className={styles.icon} />
        </span>
        <span className={styles.connector} />
      </span>
      <div className={styles.card}>
        <div className={styles.headline}>
          <div className={styles.titleRow}>
            <span className={styles.title}>{view.title}</span>
            {view.badge ? (
              <span className={badgeClass}>{view.badge.label}</span>
            ) : null}
          </div>
          <time
            className={styles.time}
            dateTime={entry.createdAt}
            title={formatDateTime(entry.createdAt)}
          >
            {formatTime(entry.createdAt)}
          </time>
        </div>
        {view.detail ? <p className={styles.detail}>{view.detail}</p> : null}
        <div className={styles.tags}>
          {entry.actorName && !view.automatic ? (
            <span className={styles.tag}>
              <UserRound className={styles.tagIcon} aria-hidden />
              {formatLabel(copy.by, { name: entry.actorName })}
            </span>
          ) : null}
          {view.automatic ? (
            <span className={styles.tag}>{copy.automatic}</span>
          ) : null}
          {view.support ? (
            <span className={styles.tag}>{copy.support}</span>
          ) : null}
        </div>
        <AdminActivityDetails details={entry.details} />
      </div>
    </li>
  );
}
