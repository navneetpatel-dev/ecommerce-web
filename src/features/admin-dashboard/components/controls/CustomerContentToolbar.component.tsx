"use client";

import {
  HelpCircle,
  MessageSquareText,
  Star,
  type LucideIcon,
} from "lucide-react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { cn } from "@/shared/utils/dom/cn";
import { customerContentStyles as styles } from "../../styles/controls/customerContent.styles";
import { AdminStatusFilter } from "../shared/AdminStatusFilter.component";
import type { CustomerContentKind } from "../../types/controls/customerControls.types";

const copy = adminCustomerControlsLabels.moderation;

interface KindOption {
  value: CustomerContentKind;
  label: string;
  icon: LucideIcon;
}

const KIND_OPTIONS: KindOption[] = [
  { value: "REVIEWS", label: copy.tabReviews, icon: Star },
  { value: "QUESTIONS", label: copy.tabQuestions, icon: HelpCircle },
  { value: "ANSWERS", label: copy.tabAnswers, icon: MessageSquareText },
];

interface KindTabButtonProps {
  option: KindOption;
  count: number;
  active: boolean;
  onSelect: (kind: CustomerContentKind) => void;
}

function KindTabButton({
  option,
  count,
  active,
  onSelect,
}: KindTabButtonProps) {
  const Icon = option.icon;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={() => onSelect(option.value)}
      className={cn(
        styles.tabBase,
        active ? styles.tabActive : styles.tabInactive,
      )}
    >
      <Icon
        className={cn(styles.tabIcon, active && styles.tabIconActive)}
        aria-hidden
      />
      <span className={styles.tabLabel}>{option.label}</span>
      <span
        className={cn(
          styles.tabCount,
          active ? styles.tabCountActive : styles.tabCountInactive,
        )}
      >
        {count}
      </span>
    </button>
  );
}

interface CustomerContentToolbarProps {
  kind: CustomerContentKind;
  status: string;
  counts: Record<CustomerContentKind, number>;
  onKindChange: (kind: CustomerContentKind) => void;
  onStatusChange: (status: string) => void;
}

/** Segmented kind switcher (Reviews / Questions / Answers) and status filter select. */
export function CustomerContentToolbar({
  kind,
  status,
  counts,
  onKindChange,
  onStatusChange,
}: CustomerContentToolbarProps) {
  const approvedLabel =
    kind === "REVIEWS" ? copy.statusApproved : copy.statusPublished;
  const approvedValue = kind === "REVIEWS" ? "APPROVED" : "PUBLISHED";

  const statusOptions = [
    { value: "PENDING", label: copy.statusPending },
    { value: approvedValue, label: approvedLabel },
    { value: "REJECTED", label: copy.statusRejected },
  ];

  return (
    <div className={styles.toolbar}>
      <div role="tablist" aria-label={copy.title} className={styles.tabList}>
        {KIND_OPTIONS.map((option) => (
          <KindTabButton
            key={option.value}
            option={option}
            count={counts[option.value]}
            active={kind === option.value}
            onSelect={onKindChange}
          />
        ))}
      </div>

      <AdminStatusFilter
        label={copy.statusAll}
        value={status}
        allLabel={copy.statusAll}
        options={statusOptions}
        onChange={onStatusChange}
      />
    </div>
  );
}
