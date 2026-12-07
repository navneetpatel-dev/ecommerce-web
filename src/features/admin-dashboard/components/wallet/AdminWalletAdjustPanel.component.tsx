"use client";

import { SlidersHorizontal, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FormFieldFrame } from "@/shared/components/forms";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import { Textarea } from "@/shared/components/ui/textarea";
import { InfiniteSingleSelect } from "@/shared/components/InfiniteSingleSelect";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { useAdminWalletAdjust } from "../../hooks/wallet/useAdminWalletAdjust.hook";
import { adminFormWidgetsStyles } from "../../styles/shared/adminFormWidgets.styles";

export function AdminWalletAdjustPanel() {
  const form = useAdminWalletAdjust();

  return (
    <RequirePermission permission={PERMISSIONS.WALLET_ADJUST}>
      <div className={adminFormWidgetsStyles.walletPanelRoot}>
        {/* Header */}
        <div className={adminFormWidgetsStyles.walletHeader}>
          <div className={adminFormWidgetsStyles.walletHeaderLeft}>
            <div className={adminFormWidgetsStyles.walletIconBadge}>
              <SlidersHorizontal className={adminFormWidgetsStyles.iconMd} />
            </div>
            <div>
              <h2 className={adminFormWidgetsStyles.walletTitle}>
                {LABELS.walletAdjustTitle}
              </h2>
              <p className={adminFormWidgetsStyles.walletSubtitle}>
                {LABELS.walletAdjustSubtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className={adminFormWidgetsStyles.walletFormContainer}>
          <div className={adminFormWidgetsStyles.gridSm2}>
            <FormFieldFrame
              label={LABELS.walletAdjustUserId}
              error={form.fieldError("userId")}
            >
              <InfiniteSingleSelect
                value={form.userId}
                onChange={form.handleUserChange}
                fetchPage={form.fetchUsers}
                placeholder={LABELS.walletAdjustUserPlaceholder}
                searchPlaceholder={LABELS.walletAdjustUserSearchPlaceholder}
                emptyMessage={LABELS.walletAdjustUserEmpty}
                error={Boolean(form.fieldError("userId"))}
                pageSize={10}
              />
            </FormFieldFrame>

            <FormFieldFrame
              label={LABELS.walletAdjustDirection}
              htmlFor="wallet-adjust-direction"
            >
              <Select
                value={form.direction}
                onValueChange={form.handleDirectionChange}
              >
                <SelectTrigger id="wallet-adjust-direction">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CREDIT">{LABELS.walletCredit}</SelectItem>
                  <SelectItem value="DEBIT">{LABELS.walletDebit}</SelectItem>
                </SelectContent>
              </Select>
            </FormFieldFrame>

            <FormFieldFrame
              label={LABELS.walletAdjustAmount}
              htmlFor="wallet-adjust-amount"
              error={form.fieldError("amount")}
            >
              <NumberInput
                id="wallet-adjust-amount"
                value={form.amount}
                min={1}
                step={1}
                showSteppers={false}
                onChange={form.setAmount}
                error={Boolean(form.fieldError("amount"))}
              />
            </FormFieldFrame>

            {form.direction === "CREDIT" ? (
              <FormFieldFrame
                label={LABELS.walletAdjustPointSource}
                htmlFor="wallet-adjust-source"
              >
                <Select
                  value={form.pointSource}
                  onValueChange={form.handlePointSourceChange}
                >
                  <SelectTrigger id="wallet-adjust-source">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PURCHASED">
                      {LABELS.reportPurchasedPoints}
                    </SelectItem>
                    <SelectItem value="PROMOTIONAL">
                      {LABELS.reportPromotionalPoints}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FormFieldFrame>
            ) : null}
          </div>

          <FormFieldFrame
            label={LABELS.walletAdjustReason}
            htmlFor="wallet-adjust-reason"
            error={form.fieldError("reason")}
            counter={{ value: form.reason, max: 255 }}
          >
            <Textarea
              id="wallet-adjust-reason"
              maxLength={255}
              value={form.reason}
              placeholder={LABELS.walletAdjustReasonPlaceholder}
              rows={3}
              onChange={form.handleReasonChange}
              error={Boolean(form.fieldError("reason"))}
            />
          </FormFieldFrame>

          <div className={adminFormWidgetsStyles.walletActionRow}>
            <Button
              type="button"
              disabled={form.loading}
              onClick={form.handleSubmit}
            >
              {form.loading ? LABELS.loading : LABELS.walletAdjustSubmit}
            </Button>
          </div>

          {form.error ? (
            <div
              role="alert"
              className={adminFormWidgetsStyles.walletErrorAlert}
            >
              <AlertCircle className={adminFormWidgetsStyles.iconSmShrink0} />
              <span>{form.error}</span>
            </div>
          ) : null}

          {form.message ? (
            <div
              role="status"
              className={adminFormWidgetsStyles.walletSuccessAlert}
            >
              <CheckCircle2 className={adminFormWidgetsStyles.iconSmShrink0} />
              <span>{form.message}</span>
            </div>
          ) : null}
        </div>
      </div>
    </RequirePermission>
  );
}
