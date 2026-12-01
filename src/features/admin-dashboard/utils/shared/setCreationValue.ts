import type {
  FieldValues,
  Path,
  PathValue,
  UseFormReturn,
} from "react-hook-form";
/** Every explicit creation preference is an unsaved user edit. */
export function setCreationValue<T extends FieldValues, K extends Path<T>>(
  form: UseFormReturn<T>,
  name: K,
  value: PathValue<T, K>,
) {
  form.setValue(name, value, { shouldDirty: true, shouldValidate: true });
}
