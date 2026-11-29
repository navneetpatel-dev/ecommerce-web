import type { ChangeEvent } from "react";

export function useTaxChangeReasonField(onChange: (value: string) => void) {
  return {
    handleChange: (event: ChangeEvent<HTMLTextAreaElement>) =>
      onChange(event.target.value),
  };
}
