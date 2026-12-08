/** Copy of the store page's tabs that the user page has no equivalent of. */
export const adminVendorViewLabels = {
  hints: {
    products: "This store's products, newest first.",
    orders: "This store's orders, newest first.",
    payouts: "Payouts to this store, newest first.",
    tickets: "Support tickets about this store, newest first.",
    ledger: "Commission on this store's sales, newest first.",
  },
  allStatuses: "All statuses",
  statusLabel: "Status",
  filteredEmpty: "No items match the selected status.",
  open: {
    products: "Open in Products",
    orders: "Open in seller orders",
    tickets: "Open in Support tickets",
  },
  payoutPeriod: "Period {from} – {to}",
  ledgerSale: "Sale {amount}",
  account: {
    title: "Account",
    hint: "Correct the store's details, or erase who is behind it while keeping its orders, payouts and tax records.",
    anonymized: "This store has been anonymized.",
    editTitle: "Edit {name}",
    saved: "Store details saved.",
    nothingChanged: "Change something to save it.",
    nameRequired: "Business name is required",
  },
  sellerTools: "Seller tools",
  showAll: "Show all {count}",
  showLess: "Show less",
  bankFacts: {
    holder: "Account holder",
    bank: "Bank",
    account: "Account number",
    ifsc: "IFSC",
  },
} as const;
