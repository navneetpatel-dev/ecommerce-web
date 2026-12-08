"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { adminActivityDetailsLabels as copy } from "@/shared/constants/labels/adminActivityDetails";
import { useActivityDetails } from "../../../hooks/controls/useActivityDetails.hook";
import { adminActivityStyles as styles } from "../../../styles/controls/adminActivity.styles";
import type { ActivityEntry } from "../../../types/controls/adminControls.types";
import { AdminActivityFactList } from "./AdminActivityFactList.component";
import { AdminActivityProductList } from "./AdminActivityProductList.component";

/** The records behind one entry, opened in place so the admin need not go looking for them. */
export function AdminActivityDetails({
  details,
}: {
  details: ActivityEntry["details"];
}) {
  const { open, panelId, toggle } = useActivityDetails();
  if (!details || (!details.facts.length && !details.products.length))
    return null;
  const Chevron = open ? ChevronUp : ChevronDown;

  return (
    <div className={styles.detailsWrap}>
      <button
        type="button"
        className={styles.detailsToggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
      >
        <span>{open ? copy.hide : copy.show}</span>
        <Chevron className={styles.tagIcon} aria-hidden />
      </button>
      {open ? (
        <div id={panelId} className={styles.detailsPanel}>
          {details.facts.length ? (
            <AdminActivityFactList facts={details.facts} />
          ) : null}
          {details.products.length ? (
            <AdminActivityProductList products={details.products} />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
