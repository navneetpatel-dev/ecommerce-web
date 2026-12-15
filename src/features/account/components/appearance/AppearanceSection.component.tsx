"use client";

import { Button } from "@/shared/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Skeleton } from "@/shared/components/ui/skeleton";
import type { RoleName } from "@/shared/constants/labels";
import { useThemeAccount } from "@/shared/hooks/theme/useThemePreferences.hook";
import { useAppearanceSettings } from "../../hooks/appearance/useAppearanceSettings.hook";
import { appearanceSettingsStyles as styles } from "../../styles/appearance/appearanceSettings.styles";
import { AppearancePreview } from "./AppearancePreview.component";

function AppearanceForm({
  accountId,
  role,
}: {
  accountId: string;
  role: RoleName;
}) {
  const settings = useAppearanceSettings(accountId, role);

  if (settings.isLoading) {
    return (
      <Skeleton
        className={styles.skeleton}
        aria-label="Loading appearance preferences"
      />
    );
  }

  if (settings.loadFailed) {
    return (
      <div>
        <p className={styles.error} role="alert">
          Could not load your appearance preferences.
        </p>
        <Button variant="outline" onClick={settings.retry}>
          Try again
        </Button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={settings.submit}>
      <fieldset
        className={styles.controls}
        disabled={settings.pending}
        aria-label="Theme preferences"
      >
        <div className={styles.field}>
          <label htmlFor="appearance-color-mode">Color mode</label>
          <Select
            value={settings.colorMode}
            onValueChange={settings.changeMode}
            disabled={settings.pending}
          >
            <SelectTrigger id="appearance-color-mode">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="system">System</SelectItem>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className={styles.field}>
          <label htmlFor="appearance-accent-color">Accent color</label>
          <Select
            value={settings.accent}
            onValueChange={settings.changeAccent}
            disabled={settings.pending}
          >
            <SelectTrigger id="appearance-accent-color">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Role default</SelectItem>
              <SelectItem value="cobalt">Cobalt</SelectItem>
              <SelectItem value="sage">Sage</SelectItem>
              <SelectItem value="brass">Brass</SelectItem>
              <SelectItem value="plum">Plum</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </fieldset>
      <AppearancePreview
        role={role}
        mode={settings.mode}
        palette={settings.label}
        themeStyle={settings.previewStyle}
      />
      <Button
        type="submit"
        disabled={!settings.dirty || settings.pending}
        loading={settings.pending}
      >
        Save preferences
      </Button>
      {settings.failed && (
        <p className={styles.error} role="alert">
          Could not save your preferences. Try again.
        </p>
      )}
      {settings.saved && (
        <p className={styles.response} role="status">
          Preferences saved.
        </p>
      )}
    </form>
  );
}

export function AppearanceSection() {
  const account = useThemeAccount();
  return (
    <section className={styles.section}>
      <header>
        <h2 className={styles.heading}>Appearance</h2>
        <p className={styles.description}>
          Applies only to your account. System follows this device’s appearance.
        </p>
      </header>
      {account ? (
        <AppearanceForm
          key={account.id}
          accountId={account.id}
          role={account.role}
        />
      ) : (
        <p className={styles.description}>
          Appearance settings are available when you sign in to your own
          account.
        </p>
      )}
    </section>
  );
}
