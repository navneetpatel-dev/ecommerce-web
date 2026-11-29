/** Vendor CSV bulk product import copy; merged via labels.ts. */
export const vendorBulkImportLabels = {
  bulkImportProducts: "Bulk import",
  bulkImportDialogTitle: "Bulk import products",
  bulkImportDialogHint:
    "One product per row, saved as a draft. A row that fails leaves nothing behind. Columns not listed here are refused.",
  bulkImportRuleCategory:
    "category is its address, such as home/cookware (or give categoryId).",
  bulkImportRuleLists:
    "For tags, highlights, secondaryCategories and imageUrls, separate them with |. For specs and variantOptions write Name: value; Name: value.",
  bulkImportRuleOption:
    "A sku adds one option priced at basePrice, with stock, variantOptions, weightGrams and lowStockAt. imageUrls must be pictures already uploaded to the shop.",
  bulkImportDownloadSample: "Download sample CSV",
  bulkImportChooseFile: "Choose CSV file",
  bulkImportSubmit: "Import",
  bulkImportImporting: "Importing…",
  bulkImportNoFile: "Choose a CSV file to import.",
  bulkImportFailed: "Could not import the file.",
  bulkImportResultsTitle: "Import results",
  bulkImportRowColumn: "Row",
  bulkImportStatusColumn: "Status",
  bulkImportDetailColumn: "Detail",
  bulkImportRowSuccess: "Created",
  bulkImportRowFailed: "Failed",
  bulkImportSummary: "{success} of {total} rows created successfully.",
  bulkImportClose: "Close",
} as const;
