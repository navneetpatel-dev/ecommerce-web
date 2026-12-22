/** Wallet, payment split, cashback and checkout payment methods copy. Subset of LABELS; merged in labels/index.ts. */
export const walletLabels = {
  wallet: "Wallet Points",
  walletBalance: "Points balance",
  walletAmountToApply: "Points to apply",
  walletUseAll: "Use full balance",
  walletRemainderDue: "Amount due today: {amount}",
  walletFullyCoversOrder:
    "Your points cover this order — no online payment needed.",
  walletNotAvailableWithCod: "Points cannot be used with cash on delivery.",
  walletPageDescription:
    "Recharge store points or use credits from returns and cashback at checkout.",
  walletPurchasedBalance: "Purchased",
  walletPromotionalBalance: "Promotional",
  walletDownloadRechargeInvoice: "Download receipt",
  walletTransactionHistory: "Transaction history",
  walletColumnDate: "Date",
  walletColumnDescription: "Description",
  walletColumnAmount: "Amount",
  walletColumnBalance: "Balance",
  walletNoTransactions: "No wallet activity yet.",
  walletCredit: "Credit",
  walletDebit: "Debit",
  walletTransactionSourceCodRefund: "COD return refund",
  walletTransactionSourceWalletRefund: "Wallet refund",
  walletTransactionSourceCashback: "Cashback",
  walletTransactionSourceCheckout: "Checkout payment",
  walletTransactionSourceExpiry: "Points expiry",
  walletTransactionSourceClawback: "Cashback recovery",
  walletTransactionSourceTopup: "Points recharge",
  walletTransactionSourceOther: "Adjustment",
  walletBalanceAfter: "Balance after {amount}",
  walletApplyPoints: "Apply points",
  walletPointsEqualsInr: "1 point = ₹1 off at checkout",
  walletRecharge: "Recharge points",
  walletRechargePresets: "Quick amounts",
  walletRechargeCustomAmount: "Custom amount",
  walletRechargeLimitsHint: "Between {min} and {max} per recharge",
  walletRechargePreview: "You will receive {points}",
  walletRechargePay: "Pay & add points",
  walletRechargeBelowMin: "Enter at least {min} per recharge",
  walletRechargeAboveMax: "Maximum recharge amount is {max}",
  walletMaxBalanceReached:
    "This recharge would exceed your maximum balance of {cap}",
  walletMaxBalanceCapNote:
    "Maximum balance from recharges: {cap}. The balance cap applies to recharges only. Refunds and cashback may increase your balance above the cap.",
  walletRechargeSuccess: "Points added to your wallet",
  walletTermsNotice:
    "Store points are non-transferable store credit. They cannot be withdrawn as cash.",

  // Payment split & cashback
  paymentSplitHeading: "Payment",
  paymentSplitWallet: "{amount} from points",
  paymentSplitRazorpay: "{amount} via Razorpay",
  /** Razorpay leg before capture is confirmed — never claim it is settled. */
  paymentSplitRazorpayDue: "{amount} due via Razorpay",
  paymentAwaitingConfirmation: "This payment is still open.",
  paymentAlreadyConfirmed: "This payment is already confirmed.",
  paymentStillOpenTitle: "Payment still open",
  paymentStillOpenBody:
    "You can pay now from this order, or cancel it to restore your cart.",
  paymentSplitCod: "Cash on delivery",
  cashbackPendingAfterDelivery:
    "Cashback pending — credited as points after delivery",
  cashbackCreditedToWallet: "{amount} cashback credited as points",
  cashbackPayNowMessage: "Pay {payNow} now, {cashback} cashback after delivery",
  cashbackPayOnDeliveryMessage:
    "Pay {payNow} on delivery, {cashback} cashback after delivery",
  cashbackAfterDeliveryMessage: "Earn {cashback} cashback after delivery",
  couponCashbackApplied: "Cashback coupon {code}",
  cashbackOfferIncluded: "Includes {offer}",

  // Checkout payment methods
  paymentMethodRazorpay: "Card / UPI / Netbanking",
  paymentMethodRazorpayDesc: "Pay securely via Razorpay",
  paymentMethodCod: "Cash on Delivery",
  paymentMethodCodDesc: "Pay when your order arrives",
  paymentMethodWallet: "Wallet points",
  paymentMethodWalletDesc: "Pay with your store points balance",
  paymentMethodWalletUnavailable: "No usable points available for this order.",
  paymentMethodWalletRemainderDue:
    "Points don’t cover this order — you’ll pay {amount} online.",
  selectPaymentMethodToContinue: "Select a payment method to continue.",
  selectWalletAmountToContinue: "Apply at least some points to continue.",
  backToShipping: "Back to shipping",
  continueToReview: "Continue to review",
  walletAppliedAtCheckout: "Points applied",
  amountDueToday: "Due today",
  amountDueOnDelivery: "Due on delivery",
  orderTotalLabel: "Order total",
  estimatedTotalLabel: "Estimated total",

  // Admin wallet-adjust panel
  walletAdjustSubtitle:
    "Manually credit or debit customer wallet points with audit logging and reason tracking",
  walletAdjustReasonPlaceholder:
    "Provide a detailed audit reason for this points adjustment...",

  // Return timelines
} as const;
