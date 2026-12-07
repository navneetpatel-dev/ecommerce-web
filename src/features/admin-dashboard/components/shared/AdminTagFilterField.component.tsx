"use client";

import type { ChangeEvent } from "react";
import { Input } from "@/shared/components/ui/input";
import { FormFieldFrame } from "@/shared/components/forms";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

/** Narrows an admin list to records carrying one tag. Tags are lower-case, so what is typed is too. */
export function AdminTagFilterField({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
    onChange(event.target.value.trim().toLowerCase());
  return (
    <FormFieldFrame label={adminControlsLabels.tags.filterLabel} htmlFor={id}>
      <Input
        id={id}
        value={value}
        onChange={handleChange}
        placeholder={adminControlsLabels.tags.filterPlaceholder}
        maxLength={30}
        className={styles.filterInput}
      />
    </FormFieldFrame>
  );
}
