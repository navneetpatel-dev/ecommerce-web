"use client";

import {
  HelpCircle,
  ListFilter,
  MessageSquareText,
  Star,
  type LucideIcon,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { cn } from "@/shared/utils/dom/cn";
import { customerContentStyles as styles } from "../../styles/controls/customerContent.styles";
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

const ALL_STATUS_VALUE = "ALL";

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

  const handleStatusSelect = (next: string) =>
    onStatusChange(next === ALL_STATUS_VALUE ? "" : next);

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

      <div className={styles.statusFilterWrap}>
        <Select
          value={status || ALL_STATUS_VALUE}
          onValueChange={handleStatusSelect}
        >
          <SelectTrigger
            aria-label={copy.statusAll}
            className={styles.statusTrigger}
          >
            <span className={styles.statusTriggerInner}>
              <ListFilter className={styles.statusFilterIcon} aria-hidden />
              <SelectValue />
            </span>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_STATUS_VALUE}>{copy.statusAll}</SelectItem>
            <SelectItem value="PENDING">{copy.statusPending}</SelectItem>
            <SelectItem value={approvedValue}>{approvedLabel}</SelectItem>
            <SelectItem value="REJECTED">{copy.statusRejected}</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
