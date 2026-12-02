"use client";

import { Cookie } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { Button } from "@/shared/components/ui/button";
import { Switch } from "@/shared/components/ui/switch";
import type { CookiePreferences } from "@/shared/hooks/cookies/useCookieBanner.hook";
import { cookiePreferencesDialogStyles } from "../../styles/dialogs/cookieComponents.styles";

interface CookiePreferencesDialogProps {
  open: boolean;
  preferences: CookiePreferences;
  onOpenChange: (open: boolean) => void;
  onAnalyticsChange: (value: boolean) => void;
  onMarketingChange: (value: boolean) => void;
  onSave: () => void;
  onAcceptAll: () => void;
}

export function CookiePreferencesDialog({
  open,
  preferences,
  onOpenChange,
  onAnalyticsChange,
  onMarketingChange,
  onSave,
  onAcceptAll,
}: CookiePreferencesDialogProps) {
  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={Cookie}
      eyebrow="Privacy settings"
      title="Cookie preferences"
      description="Choose which cookies you allow. Necessary cookies are always on because they keep the site working."
      size="md"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            className="rounded-xl"
            onClick={onAcceptAll}
          >
            Accept all
          </Button>
          <Button type="button" className="rounded-xl" onClick={onSave}>
            Save preferences
          </Button>
        </div>
      }
    >
      <AppDialogSection
        title="Cookie categories"
        hint="Manage optional analytics and marketing preferences."
        icon={Cookie}
      >
        <div className={cookiePreferencesDialogStyles.stack}>
          <div className={cookiePreferencesDialogStyles.itemRow}>
            <div>
              <p className={cookiePreferencesDialogStyles.title}>Necessary</p>
              <p className={cookiePreferencesDialogStyles.description}>
                Required for login, cart, checkout, and security.
              </p>
            </div>
            <Switch
              checked
              disabled
              aria-label="Necessary cookies always enabled"
            />
          </div>

          <div className={cookiePreferencesDialogStyles.itemRow}>
            <div>
              <p className={cookiePreferencesDialogStyles.title}>Analytics</p>
              <p className={cookiePreferencesDialogStyles.description}>
                Helps us understand traffic and improve product discovery.
              </p>
            </div>
            <Switch
              checked={preferences.analytics}
              onCheckedChange={onAnalyticsChange}
              aria-label="Allow analytics cookies"
            />
          </div>

          <div className={cookiePreferencesDialogStyles.itemRow}>
            <div>
              <p className={cookiePreferencesDialogStyles.title}>Marketing</p>
              <p className={cookiePreferencesDialogStyles.description}>
                Used for personalized offers and campaign measurement.
              </p>
            </div>
            <Switch
              checked={preferences.marketing}
              onCheckedChange={onMarketingChange}
              aria-label="Allow marketing cookies"
            />
          </div>
        </div>
      </AppDialogSection>
    </AppDialog>
  );
}
