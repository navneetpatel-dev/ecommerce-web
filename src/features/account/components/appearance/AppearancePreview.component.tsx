import type { CSSProperties } from "react";
import { ROLES, type RoleName } from "@/shared/constants/labels";
import type { ThemeMode } from "@/shared/types/theme.types";
import { appearanceSettingsStyles as styles } from "../../styles/appearance/appearanceSettings.styles";

const previewCopy = {
  [ROLES.SUPER_ADMIN]: {
    heading: "Super admin dashboard",
    selected: "Stores",
    status: "Active",
    action: "View stores",
  },
  [ROLES.VENDOR_OWNER]: {
    heading: "Vendor dashboard",
    selected: "Orders",
    status: "Fulfilled",
    action: "View orders",
  },
  [ROLES.CUSTOMER]: {
    heading: "Storefront",
    selected: "My orders",
    status: "Delivered",
    action: "Continue shopping",
  },
} as const;

export function AppearancePreview({
  role,
  mode,
  palette,
  themeStyle,
}: {
  role: RoleName;
  mode: ThemeMode;
  palette: string;
  themeStyle: CSSProperties;
}) {
  const copy =
    previewCopy[role as keyof typeof previewCopy] ??
    previewCopy[ROLES.CUSTOMER];
  return (
    <section
      className={styles.preview}
      style={themeStyle}
      aria-label="Theme preview"
    >
      <h3 className={styles.previewHeading}>Preview</h3>
      <p className={styles.previewCaption}>
        {palette} · {mode === "dark" ? "Dark" : "Light"}
      </p>
      <div className={styles.previewCard}>
        <div className={styles.previewRow}>
          <p className={styles.previewHeading}>{copy.heading}</p>
          <span className={styles.selected}>{copy.selected}</span>
        </div>
        <div className={styles.previewRow}>
          <span className={styles.badge}>{copy.status}</span>
          <span className={styles.primary}>{copy.action}</span>
        </div>
      </div>
    </section>
  );
}
