/** Platform settings copy. Subset of LABELS; merged in labels/index.ts. */
export const settingsLabels = {
  platformSettings: "Platform Settings",
  platformSettingsHint:
    "Manage commission, returns, shipping thresholds, support contact, and moderation defaults.",
  settingsCommerce: "Commerce",
  settingsCommerceHint: "Commission and product moderation defaults.",
  settingsFulfillment: "Fulfillment",
  settingsFulfillmentHint: "Returns, free shipping, and payout timing.",
  settingsSupport: "Support",
  settingsSupportHint: "Customer-facing contact details and helpdesk windows.",
  ticketReopenWindowDays: "Ticket reopen window",
  ticketReopenWindowDaysHint:
    "Days after resolve during which a customer may reopen a support ticket.",
  bugVerifyWindowDays: "Bug auto-verify window",
  bugVerifyWindowDaysHint:
    "Days after a bug is marked fixed before it auto-transitions to verified.",
  bugCloseWindowDays: "Bug auto-close window",
  bugCloseWindowDaysHint:
    "Days after a bug is verified before it auto-transitions to closed.",
  defaultCommissionRate: "Default commission rate",
  tcsRatePercent: "Marketplace TCS rate (%)",
  tcsRateHint:
    "Tax collected at source under CGST Act s.52 on taxable marketplace sales. Set 0 to disable.",
  tdsRatePercent: "TDS rate at payout (%)",
  tdsRateHint:
    "TDS under section 194-O deducted when settling vendor payouts. Set 0 to disable.",
  tds194oExemptionThreshold: "194-O exemption threshold",
  tds194oExemptionThresholdHint:
    "No TDS on sole proprietors whose sales on the platform this financial year stay within this amount. Set 0 to disable.",
  commissionGstRatePercent: "Commission GST rate (%)",
  commissionGstRateHint:
    "GST charged on marketplace commission invoices issued to vendors (SAC 9985).",
  platformLegalName: "Platform legal name",
  platformGstin: "Platform GSTIN",
  platformGstinHint:
    "Ecommerce operator GSTIN used on commission invoices and GSTR-8.",
  platformState: "Platform state",
  reports: "Reports",
  reportsHubHint:
    "Filtered, paginated tabular reports with Excel export from frozen ledger data.",
  reportFilters: "Filters",
  reportsStartMessage:
    "Open Filters, choose a report, and select Load report. Adjust the date range and other filters as needed.",
  reportsOpenFilters: "Open filters",
  reportDatesRequired:
    "Select both From and To dates to load or export this report.",
  reportChooseDates: "Select a date range",
  reportFiltersHint:
    "Choose a report and date range, then load or export results.",
  reportFilterSummaryStatus: "Status",
  reportNoRowsHint:
    "No rows match these filters. Adjust the filters above and load again.",
  reportSelect: "Report",
  reportStatusUnavailable:
    "Choose a report with status options to filter by status.",
  reportWaitForLoad: "Wait for the report to finish loading.",
  reportSelectToEnableFilters: "Choose a report to enable the filters.",
  reportCategory: "Category",
  reportVendor: "Vendor",
  exportExcel: "Export Excel",
  reportExportPreparing: "Preparing your export…",
  reportExportTimeout:
    "This is taking longer than expected — try again in a moment or pick a shorter date range.",
  reportExportRateLimited: "Too many exports — try again in a minute.",
  reportExportFiltersLocked: "Filters are locked while your export finishes.",
  reportExportButtonLocked:
    "Wait for the current export to finish before starting another.",
  reportExportOtherFormatLocked:
    "Wait for the current export to finish before choosing another format.",
  reportExportSelectReportFirst: "Choose a report before exporting.",
  reportExportLoadReportFirst: "Load the report before exporting.",
  reportInvalidRange: "The end date must be on or after the start date.",
  reportLoadError: "Could not load report.",
  reportCatalogError: "Could not load report catalog.",
  reportType: "Report type",
  format: "Format",
  rows: "Rows",
  uuidPlaceholder: "UUID",
  refundsToCustomer: "Refunds to customer",
  emptyCell: "—",
  approvedCount: "Approved",
  pendingCount: "Pending",
  rejectedCount: "Rejected",
  promotionalPointsTtlDays: "Promotional points expiry",
  promotionalPointsTtlDaysHint:
    "Days a promotional wallet credit stays usable before it expires and is debited back. Set 0 to disable expiry.",
  refundSlaBusinessDays: "Refund SLA (business days)",
  refundSlaBusinessDaysHint:
    "Business days shown to customers as the expected bank posting time after a refund is initiated.",
  settingsScheduledReports: "Scheduled reports",
  settingsScheduledReportsHint:
    "Automated report email digest sent to admins on a weekly cadence.",
  scheduledReportsEnabled: "Send scheduled report emails",
  scheduledReportsTypes: "Report types",
  scheduledReportsTypesHint: "Reports included in each digest email.",
  scheduledReportsRecipients: "Recipients",
  scheduledReportsRecipientsHint:
    "Comma-separated email addresses. Leave blank to email every Super Admin.",
  scheduledReportsRecipientsPlaceholder: "ops@example.com, finance@example.com",
  scheduledReportsDayOfWeek: "Day of week",
  scheduledReportsHourUtc: "Hour (UTC)",
  scheduledReportsSunday: "Sunday",
  scheduledReportsMonday: "Monday",
  scheduledReportsTuesday: "Tuesday",
  scheduledReportsWednesday: "Wednesday",
  scheduledReportsThursday: "Thursday",
  scheduledReportsFriday: "Friday",
  scheduledReportsSaturday: "Saturday",
  scheduledReportsSearchPlaceholder: "Search report types...",
  scheduledReportsSelectAll: "Select all",
  scheduledReportsClearAll: "Clear all",
  scheduledReportsCategoryAll: "All reports",
  scheduledReportsCategoryFinance: "Finance & Tax",
  scheduledReportsCategoryOps: "Operations",
  scheduledReportsCategoryCatalog: "Catalog & Growth",
  scheduledReportsNoMatches: "No report types match your search",
  scheduledReportsSelectedCount: "selected",
  // Maintenance mode (B-11)
  settingsMaintenance: "Maintenance mode",
  settingsMaintenanceHint:
    "While on, shoppers see the maintenance page. Admin, seller and sign-in pages stay open.",
  settingsMaintenanceEnabled: "Storefront status",
  settingsMaintenanceOn: "Under maintenance",
  settingsMaintenanceOff: "Open",
  settingsMaintenanceMessage: "Message to shoppers",
  settingsMaintenanceMessagePlaceholder: "e.g. We're upgrading checkout.",
  settingsMaintenanceUntil: "Expected back (optional)",
  maintenanceBackBy: "We expect to be back by {time}.",
  // Report column headers not already covered above (must match BE REPORT_COLUMN_LABELS keys)
} as const;
