import type { DetailLayout } from "@/shared/utils/formatting/recordDetailLayouts";
import { humanizeKey } from "@/shared/utils/formatting/recordDetails";
import type { ReportColumnMeta } from "../../api/table/reportsEngine.api";
import { formatReportCell } from "./formatReportCell";
import { reportColumnHeader } from "./reportColumns";

const families = [
  {
    types: [
      "gst-tcs-summary",
      "tds-194o-summary",
      "hsn-sales-summary",
      "state-tax-collection",
      "credit-debit-note-register",
      "vendor-gst-sales",
      "vendor-tcs-credit",
      "vendor-tds-certificate",
      "tax-invoice-register",
      "vendor-tax-invoice-register",
      "b2b-gstin-sales-register",
      "gstr-1-filing",
      "gstr-3b-summary",
    ],
    leading: [
      "documentNumber",
      "documentNo",
      "taxInvoiceNo",
      "invoiceNumber",
      "hsnCode",
      "period",
    ],
    headings: [
      "Fiscal identity",
      "Taxable amounts and adjustments",
      "Document dates",
    ],
    metricsFirst: false,
  },
  {
    types: [
      "reconciliation",
      "vendor-settlement",
      "commission-revenue",
      "vendor-payout-statement",
      "vendor-commission-deducted",
      "payment-gateway-reconciliation",
      "gift-card-liability",
      "cod-remittance",
      "vendor-payout-reconciliation",
      "customer-wallet-statement",
      "wallet-liability",
      "wallet-recharge",
      "cashback-write-offs",
    ],
    leading: [
      "reconStatus",
      "status",
      "netPayout",
      "netAmount",
      "balance",
      "amount",
      "variance",
      "writtenOffAmount",
    ],
    headings: ["Statement context", "Reconciliation", "Period and dates"],
    metricsFirst: true,
  },
  {
    types: [
      "order-sla",
      "cancellations",
      "refund-return",
      "stuck-orders",
      "vendor-return-refund",
      "vendor-fulfillment-sla",
      "customer-order-history",
      "shipping-logistics",
      "support-ticket-sla",
    ],
    leading: [
      "status",
      "shipmentStatus",
      "returnStatus",
      "reasonCode",
      "orderReference",
      "trackingNumber",
    ],
    headings: [
      "Affected record and outcome",
      "Service and financial measures",
      "Operational timing",
    ],
    metricsFirst: false,
  },
  {
    types: [
      "audit-log",
      "vendor-inventory",
      "vendor-kyc-compliance",
      "platform-inventory",
    ],
    leading: [
      "action",
      "status",
      "lowStock",
      "stock",
      "sku",
      "productName",
      "vendorName",
    ],
    headings: [
      "Record and scope",
      "Stock or compliance measures",
      "Snapshot timing",
    ],
    metricsFirst: false,
  },
];

const performance = {
  leading: [
    "gmv",
    "netSales",
    "productName",
    "categoryName",
    "vendorName",
    "orderCount",
    "rating",
  ],
  headings: ["Reporting scope", "Performance metrics", "Reporting period"],
  metricsFirst: true,
};

export function reportDetailLayout(
  type: string,
  columns: readonly ReportColumnMeta[],
  label?: string,
): DetailLayout {
  const family =
    families.find((entry) => entry.types.includes(type)) ?? performance;
  const remainingColumns = columns.filter(
    (column) => !family.leading.includes(column.key),
  );
  const timing = remainingColumns.filter(
    (column) => column.format === "date" || /period|date|At$/.test(column.key),
  );
  const measures = remainingColumns.filter(
    (column) =>
      !timing.includes(column) &&
      ([
        "currency",
        "points",
        "number",
        "integer",
        "decimal",
        "percent",
      ].includes(column.format ?? "") ||
        /(?:Amount|Count|Rate|Hours|Qty|Value|Total|Units|Stock|Quantity)$/.test(
          column.key,
        )),
  );
  const context = remainingColumns.filter(
    (column) => !timing.includes(column) && !measures.includes(column),
  );
  const sections = [
    { title: family.headings[0], fields: context.map((column) => column.key) },
    { title: family.headings[1], fields: measures.map((column) => column.key) },
    { title: family.headings[2], fields: timing.map((column) => column.key) },
  ];
  if (family.metricsFirst)
    [sections[0], sections[1]] = [sections[1], sections[0]];
  return {
    title: label ?? humanizeKey(type),
    summary: family.leading.filter((key) =>
      columns.some((column) => column.key === key),
    ),
    sections,
    restrictToLayout: true,
    formatField: (field) => {
      const column = columns.find((meta) => meta.key === field.key);
      return column
        ? {
            ...field,
            label: reportColumnHeader(column),
            displayValue: formatReportCell(
              field.value,
              column.format,
              column.key,
            ),
          }
        : field;
    },
  };
}
