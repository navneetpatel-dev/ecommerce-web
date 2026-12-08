import { describe, expect, it } from "vitest";
import { selectStyles } from "../select.styles";

describe("selectStyles.trigger", () => {
  // line-clamp sets display:-webkit-box, which overrides a flex wrapper and
  // stacks a leading icon above the selected value.
  it("does not line-clamp the trigger's direct spans", () => {
    expect(selectStyles.trigger).not.toContain("[&>span]:line-clamp");
    expect(selectStyles.trigger).toContain("[&>span]:truncate");
  });
});
