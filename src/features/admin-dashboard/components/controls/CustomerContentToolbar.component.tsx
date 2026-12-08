"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import type { CustomerContentKind } from "../../types/controls/customerControls.types";

const copy = adminCustomerControlsLabels.moderation;

const KIND_OPTIONS: { value: CustomerContentKind; label: string }[] = [
  { value: "REVIEWS", label: copy.tabReviews },
  { value: "QUESTIONS", label: copy.tabQuestions },
  { value: "ANSWERS", label: copy.tabAnswers },
];

const ALL_STATUS_VALUE = "ALL";

interface KindTabButtonProps {
  option: { value: CustomerContentKind; label: string };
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
  const handleSelect = () => onSelect(option.value);
  return (
    <button
      type="button"
      onClick={handleSelect}
      className={active ? styles.contentKindTabActive : styles.contentKindTab}
    >
      <span>{option.label}</span>
      <span className={styles.contentKindCount}>{count}</span>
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

/** Kind pill switcher (Reviews / Questions / Answers) and status filter select. */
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
    <div className={styles.contentToolbar}>
      <div className={styles.contentKindTabs}>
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
      <div className={styles.contentStatusSelect}>
        <Select
          value={status || ALL_STATUS_VALUE}
          onValueChange={handleStatusSelect}
        >
          <SelectTrigger aria-label={copy.statusAll}>
            <SelectValue />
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
