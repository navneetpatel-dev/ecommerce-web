import { afterEach, describe, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { expectWholeCategoryTree } from "@/shared/testing/categoryDropdown";
import { ReportCategorySelect } from "../components/filters/ReportCategorySelect.component";

afterEach(() => vi.restoreAllMocks());

describe("the report category filter", () => {
  it("offers every level of the tree", async () => {
    await expectWholeCategoryTree(
      <ReportCategorySelect value="" onChange={vi.fn()} />,
      LABELS.reportCategory,
    );
  });
});
