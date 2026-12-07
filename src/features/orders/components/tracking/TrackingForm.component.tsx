"use client";

import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { Card, CardContent } from "@/shared/components/ui/card";
import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { ordersComponentsStyles as styles } from "../../styles/actions/ordersComponents.styles";

interface TrackingFormProps {
  trackingNumber: string;
  onTrackingNumberChange: (value: string) => void;
  onSubmit: () => void;
  onClear?: () => void;
  isLoading?: boolean;
}

export function TrackingForm({
  trackingNumber,
  onTrackingNumberChange,
  onSubmit,
  onClear,
  isLoading = false,
}: TrackingFormProps) {
  const currentUser = useAuthStore((s) => s.currentUser);
  const canSubmit = trackingNumber.trim().length > 0 && !isLoading;

  const handleTrackingNumberChange = (event: ChangeEvent<HTMLInputElement>) => {
    onTrackingNumberChange(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmit();
  };

  return (
    <Card className={styles.searchCard}>
      <CardContent className={styles.searchCardContent}>
        <form onSubmit={handleSubmit} className={styles.formRoot}>
          <FormFieldFrame
            label={LABELS.trackingNumber}
            htmlFor="tracking-number"
          >
            <div className={styles.formRow}>
              <div className={styles.inputWrap}>
                <Search className={styles.inputIcon} aria-hidden="true" />
                <Input
                  id="tracking-number"
                  maxLength={120}
                  placeholder={LABELS.trackingNumberPlaceholder}
                  className={styles.inputWithIcon}
                  value={trackingNumber}
                  onChange={handleTrackingNumberChange}
                  autoComplete="off"
                />
                {trackingNumber.length > 0 && onClear ? (
                  <IconCloseButton
                    variant="inline"
                    label="Clear tracking number"
                    onClick={onClear}
                    className={styles.clearButton}
                  />
                ) : null}
              </div>

              <DisabledActionHint
                disabled={trackingNumber.trim().length === 0}
                message={LABELS.trackingNumberRequired}
              >
                <Button
                  type="submit"
                  className={styles.buttonShrink}
                  disabled={!canSubmit}
                  loading={isLoading}
                >
                  {LABELS.track}
                </Button>
              </DisabledActionHint>
            </div>
          </FormFieldFrame>

          <div className={styles.formHelperRow}>
            <span>
              Enter the carrier tracking ID from your shipping confirmation.
            </span>
            {currentUser ? (
              <Link href={PATHS.orders} className={styles.formHelperLink}>
                View my orders
              </Link>
            ) : (
              <Link
                href={`${PATHS.login}?returnTo=${encodeURIComponent(PATHS.orderTracking)}`}
                className={styles.formHelperLink}
              >
                Sign in for full delivery details
              </Link>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
