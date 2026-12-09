import { useQuery } from "@tanstack/react-query";
import { validateDeliveryPincode } from "@/shared/api/serviceability.api";
import { PINCODE_PATTERN } from "@/shared/constants/geo/pincode";
import { LABELS } from "@/shared/constants/labels";
import {
  addressFieldChecks,
  PINCODE_LENGTH,
  type AddressFormValues,
} from "@/shared/schemas/address.schema";
import {
  allRequiredFieldsMet,
  firstMissingRequiredHint,
} from "@/shared/utils/validation/firstMissingRequiredHint";

export function useAddressFormValidation(
  form: AddressFormValues,
  pincodeFieldError: string | undefined,
) {
  const completePincode = form.pincode.length === PINCODE_LENGTH;
  const hasPincodeFormat = PINCODE_PATTERN.test(form.pincode);
  const pincodeQuery = useQuery({
    queryKey: ["shipping", "pincode", form.pincode],
    queryFn: ({ signal }) => validateDeliveryPincode(form.pincode, signal),
    enabled: hasPincodeFormat,
    retry: false,
  });
  const confirmedPincode =
    hasPincodeFormat && pincodeQuery.isSuccess && pincodeQuery.data.valid;
  const pincodeError =
    completePincode && (!hasPincodeFormat || pincodeQuery.data?.valid === false)
      ? LABELS.deliveryPincodeNotFound
      : pincodeFieldError;
  const canRetryPincode = hasPincodeFormat && pincodeQuery.isError;
  const pincodeHint = canRetryPincode
    ? LABELS.addressPincodeCheckFailed
    : hasPincodeFormat && pincodeQuery.isPending
      ? LABELS.checkingAddressPincode
      : undefined;
  const retryPincode = () => void pincodeQuery.refetch();

  const requiredChecks = addressFieldChecks(form);
  // GPS is optional: a denied or failed capture must not block Save.
  const canSubmit =
    allRequiredFieldsMet(requiredChecks) && confirmedPincode && !pincodeError;
  const disableHint =
    firstMissingRequiredHint(requiredChecks) ??
    pincodeError ??
    pincodeHint ??
    "";

  return {
    canSubmit,
    disableHint,
    pincodeError,
    pincodeHint,
    onRetryPincode: canRetryPincode ? retryPincode : undefined,
  };
}
