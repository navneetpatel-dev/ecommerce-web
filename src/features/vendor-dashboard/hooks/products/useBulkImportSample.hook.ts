import { saveCsv } from "@/shared/utils/files/fileDownload";
import { BULK_IMPORT_COLUMNS } from "../../constants/products/bulkImport";
import { bulkImportSample } from "../../utils/products/bulkImportSample";

export function useBulkImportSample() {
  return {
    columns: BULK_IMPORT_COLUMNS.join(", "),
    download: () => saveCsv(bulkImportSample(), "products-sample.csv"),
  };
}
