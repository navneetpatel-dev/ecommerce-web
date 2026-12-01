import {
  useWatch,
  type FieldValues,
  type UseFormReturn,
} from "react-hook-form";
import type { ZodType } from "zod";
import { creationValidationMessage } from "../../utils/shared/creationValidation";

export function useAdminCreationReview<T extends FieldValues>(
  form: UseFormReturn<T>,
  schema: ZodType<T>,
  labels: Record<string, string>,
  describe: (values: T) => string,
) {
  const values = useWatch({ control: form.control });
  const validation = schema.safeParse(values);
  return {
    disabledReason: validation.success
      ? null
      : creationValidationMessage(validation.error.issues, labels),
    confirmationDescription: validation.success
      ? describe(validation.data)
      : "Review the required fields before continuing.",
  };
}
