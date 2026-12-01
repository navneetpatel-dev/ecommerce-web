import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useForm, useWatch } from "react-hook-form";
import { ApiError } from "@/shared/types/apiError.types";
import { useApiFormErrors } from "../useApiFormErrors.hook";
function setup(error: ApiError) {
  return renderHook(() => {
    const form = useForm({
      defaultValues: { email: "old@example.invalid", mode: "NEW" },
    });
    const scope = useWatch({ control: form.control, name: "mode" });
    const status = useApiFormErrors(form, error, "Failed", undefined, scope);
    return { ...status, form, errors: form.formState.errors };
  });
}
describe("API form correction", () => {
  it("clears a stale mapped error and summary when its value changes", async () => {
    const hook = setup(
      new ApiError("VALIDATION_ERROR", "Invalid", {
        fieldErrors: { email: ["Already registered"] },
      }),
    );
    await waitFor(() =>
      expect(hook.result.current.errors.email?.message).toBe(
        "Already registered",
      ),
    );
    act(() =>
      hook.result.current.form.setValue("email", "corrected@example.invalid"),
    );
    await waitFor(() => expect(hook.result.current.formLevelError).toBeNull());
    expect(hook.result.current.errors.email).toBeUndefined();
    expect(hook.result.current.form.getValues("email")).toBe(
      "corrected@example.invalid",
    );
  });
  it("retires errors for the old active branch when the mode changes", async () => {
    const hook = setup(
      new ApiError("VALIDATION_ERROR", "Invalid", {
        fieldErrors: { email: ["Already registered"] },
      }),
    );
    await waitFor(() => expect(hook.result.current.errors.email).toBeDefined());
    act(() => hook.result.current.form.setValue("mode", "EXISTING"));
    await waitFor(() => expect(hook.result.current.formLevelError).toBeNull());
    expect(hook.result.current.errors.email).toBeUndefined();
  });
  it("keeps an unrendered error visible when an unrelated field changes", async () => {
    const hook = setup(
      new ApiError("VALIDATION_ERROR", "Invalid", {
        pathErrors: { "unrendered.field": ["Needs attention"] },
      }),
    );
    act(() =>
      hook.result.current.form.setValue("email", "other@example.invalid"),
    );
    expect(hook.result.current.formLevelError).toBe("Needs attention");
  });
});
