"use client";

import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { LABELS } from "@/shared/constants/labels";
import { AdminSelectFilterField } from "../shared/AdminSelectFilterField.component";
import { AdminTagFilterField } from "../shared/AdminTagFilterField.component";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";

const ALL = "All";
const OPTIONS = [
  { value: "true", label: LABELS.yes },
  { value: "false", label: LABELS.no },
];

interface AdminListControlFiltersProps {
  kind: "user" | "vendor";
  tag: string;
  restricted: string;
  onTagChange: (value: string) => void;
  onRestrictedChange: (value: string) => void;
}

/** The Super Admin's two extra filters on a list: carries a tag, is restricted. */
export function AdminListControlFilters({
  kind,
  tag,
  restricted,
  onTagChange,
  onRestrictedChange,
}: AdminListControlFiltersProps) {
  return (
    <div className={styles.formRow}>
      <AdminTagFilterField
        id={`${kind}-tag-filter`}
        value={tag}
        onChange={onTagChange}
      />
      <AdminSelectFilterField
        id={`${kind}-restricted-filter`}
        label={adminCustomerControlsLabels.restrict.badge}
        value={restricted}
        allLabel={ALL}
        options={OPTIONS}
        onChange={onRestrictedChange}
      />
    </div>
  );
}
