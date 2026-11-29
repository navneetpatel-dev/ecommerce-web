import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SecondaryCategoriesList } from "../../components/specs/SecondaryCategoriesList.component";

describe("a secondary category chip", () => {
  it("links to the category's full path", () => {
    render(
      <SecondaryCategoriesList
        categories={[
          {
            id: "c1",
            name: "Frying pans",
            slug: "frying-pans",
            path: "home/frying-pans",
          },
        ]}
      />,
    );
    expect(screen.getByRole("link", { name: "Frying pans" })).toHaveAttribute(
      "href",
      "/category/home/frying-pans",
    );
  });
});
