"use client";

import type { CheckoutQuote } from "@/shared/api/types";
import { CheckoutStepActions } from "../page-view/CheckoutStepActions.component";
import { LABELS } from "@/shared/constants/labels";
import { WalletApplySection } from "../wallet/WalletApplySection.component";
import { CheckoutGiftCardSection } from "../wallet/CheckoutGiftCardSection.component";
import { PaymentOptionsList } from "./PaymentOptionsList.component";
import { usePaymentStep } from "../../hooks/payment/usePaymentStep.hook";
import { PAYMENT_STEP_STYLES } from "../../styles/payment/paymentStep.styles";

interface PaymentStepProps {
  isPending: boolean;
  selectedMethod?: string | null;
  quote?: CheckoutQuote | null;
  walletAmountToUse: number;
  onSelect: (method: string) => void;
  onWalletAmountChange: (amount: number) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function PaymentStep({
  isPending,
  selectedMethod,
  quote,
  walletAmountToUse,
  onSelect,
  onWalletAmountChange,
  onContinue,
  onBack,
}: PaymentStepProps) {
  const {
    walletBalance,
    amountDue,
    maxApplicable,
    walletSelected,
    canUseCod,
    canUseWallet,
    canContinue,
    continueHint,
    handleSelectMethod,
    remainderDueText,
  } = usePaymentStep({
    isPending,
    selectedMethod,
    quote,
    walletAmountToUse,
    onSelect,
    onWalletAmountChange,
  });

  return (
    <div className={PAYMENT_STEP_STYLES.root}>
      <PaymentOptionsList
        selectedMethod={selectedMethod}
        isPending={isPending}
        canUseCod={canUseCod}
        canUseWallet={canUseWallet}
        onSelect={handleSelectMethod}
      />

      <CheckoutGiftCardSection
        disabled={isPending || !quote}
        onSelect={onSelect}
        onWalletAmountChange={onWalletAmountChange}
      />

      {walletSelected ? (
        <div className={PAYMENT_STEP_STYLES.walletWrapper}>
          <WalletApplySection
            walletBalance={walletBalance}
            maxApplicable={maxApplicable}
            walletAmountToUse={walletAmountToUse}
            amountDue={amountDue}
            disabled={isPending || !quote}
            onAmountChange={onWalletAmountChange}
          />
          {remainderDueText ? (
            <p className={PAYMENT_STEP_STYLES.walletRemainderText}>
              {remainderDueText}
            </p>
          ) : null}
        </div>
      ) : null}

      <CheckoutStepActions
        back={{
          label: LABELS.backToShipping,
          onClick: onBack,
          disabled: isPending,
        }}
        label={LABELS.continueToReview}
        onContinue={onContinue}
        disabled={!canContinue || isPending}
        disabledHint={continueHint}
      />
    </div>
  );
}
