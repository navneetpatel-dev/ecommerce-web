/** My gift cards, the admin gift card list, and gift cards at checkout. Subset of LABELS. */
export const giftCardsManageLabels = {
  // Customer: my gift cards
  myGiftCards: "My gift cards",
  myGiftCardsDescription:
    "Cards you've sent and cards you've redeemed into your wallet.",
  giftCardsPurchased: "Sent by you",
  giftCardsRedeemedByYou: "Redeemed by you",
  giftCardsPurchasedEmpty: "You haven't sent a gift card yet.",
  giftCardsRedeemedEmpty: "You haven't redeemed a gift card yet.",
  giftCardCode: "Code",
  giftCardRecipient: "Recipient",
  giftCardFrom: "From",
  giftCardStatus: "Status",
  giftCardSentOn: "Sent",
  giftCardExpires: "Expires",
  giftCardNoExpiry: "No expiry",
  giftCardOptionalExpiry: "Expiry date (optional)",
  giftCardOptionalExpiryHint:
    "Leave blank for no expiry. A selected date ends at midnight India time.",
  giftCardClearExpiry: "Clear expiry",
  giftCardExtendExpiry: "Extend expiry",
  giftCardExtendExpiryTitle: "Extend expiry for {code}",
  giftCardExtendExpiryDescription:
    "Expired paid cards become active again when their expiry is extended.",
  giftCardExtendReasonHint: "Give a reason for extending the expiry date.",
  giftCardExtendExpiryHint:
    "Choose a future expiry date after {date} (India time).",
  giftCardUpdateExpiry: "Update expiry",
  giftCardNewExpiry: "New expiry date",
  giftCardValidExpiry: "Select a valid expiry date",
  giftCardFutureExpiry: "Expiry date must be in the future",
  giftCardLaterExpiry: "New expiry date must be after the current expiry date",
  giftCardMaxExpiry: "Expiry date cannot be more than 10 years from now",
  giftCardRedeemedOn: "Redeemed",
  giftCardResend: "Email again",
  giftCardResent: "Gift card emailed again to {email}.",
  giftCardResendFailed: "Could not email the gift card. Please try again.",
  giftCardSendOne: "Send a gift card",
  giftCardSomeone: "Someone",

  // Admin
  adminGiftCards: "Gift cards",
  adminGiftCardsDescription:
    "Every gift card sold, what customers can still redeem, and deactivation.",
  giftCardOutstanding: "Can still be redeemed",
  giftCardOutstandingCount: "Active cards",
  giftCardIssued: "Sold",
  giftCardRedeemedTotal: "Redeemed",
  giftCardExpiredTotal: "Expired",
  giftCardCancelledTotal: "Deactivated",
  giftCardSearchPlaceholder: "Code, recipient or buyer email",
  giftCardAllStatuses: "All statuses",
  giftCardBuyer: "Buyer",
  giftCardRedeemer: "Redeemed by",
  giftCardDeactivate: "Deactivate",
  giftCardDeactivateTitle: "Deactivate gift card {code}?",
  giftCardDeactivateBody:
    "It can no longer be redeemed. This does not refund the buyer; it is recorded in the audit log.",
  giftCardDeactivatePlaceholder: "Why is this card being deactivated?",
  giftCardDeactivated: "Gift card deactivated.",
  giftCardDeactivateFailed: "Could not deactivate the gift card.",
  giftCardsTableAria: "Gift cards",
  issueGiftCard: "Issue gift card",
  issueGiftCardTitle: "Issue a new gift card",
  issueGiftCardDescription:
    "Send a promotional or administrative gift card to a customer's email.",

  // Checkout
  checkoutGiftCardTitle: "Have a gift card?",
  checkoutGiftCardHint:
    "Its value is added to your wallet and applied to this order. Anything left over stays in your wallet.",
  checkoutGiftCardCode: "Gift card code",
  checkoutGiftCardApply: "Apply",
  checkoutGiftCardApplied:
    "Gift card {code} added {amount} to your wallet, applied to this order.",
  checkoutGiftCardFailed: "Could not apply this gift card.",
  checkoutGiftCardNotFound:
    "No gift card has this code. Check it and try again.",
} as const;
