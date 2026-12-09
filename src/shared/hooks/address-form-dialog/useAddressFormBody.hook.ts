import { useQuery } from "@tanstack/react-query";
import { validateDeliveryPincode } from "@/shared/api/serviceability.api";
import { PINCODE_PATTERN } from "@/shared/constants/geo/pincode";
import {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useCaptureLocation } from "./useCaptureLocation.hook";
import { LABELS } from "@/shared/constants/labels";
import { useManualFormFieldErrors } from "@/shared/hooks/forms/useManualFormFieldErrors.hook";
import {
  applyApiErrorsToManualForm,
  getFormLevelApiError,
} from "@/shared/utils/api-errors/applyApiFormErrors";
import {
  allRequiredFieldsMet,
  firstMissingRequiredHint,
} from "@/shared/utils/validation/firstMissingRequiredHint";
import {
  addressFieldChecks,
  PINCODE_LENGTH,
  toAddressFormState as toFormState,
  toAddressInput as toInput,
  type AddressFormValues,
} from "@/shared/schemas/address.schema";
import type { Address, AddressInput } from "@/shared/api/types";
import { useAuthStore } from "@/shared/stores/auth/auth.store";

type AddressField = keyof AddressFormValues;

interface UseAddressFormBodyParams {
  address?: Address | null;
  hasAddresses: boolean;
  onSubmit: (body: AddressInput) => Promise<void>;
  onClose: () => void;
  /** Notifies the host dialog so it can confirm before discarding edits. */
  onDirtyChange?: (dirty: boolean) => void;
}

export function useAddressFormBody({
  address,
  hasAddresses,
  onSubmit,
  onClose,
  onDirtyChange,
}: UseAddressFormBodyParams) {
  const currentUser = useAuthStore((state) => state.currentUser);
  const [form, setForm] = useState<AddressFormValues>(() =>
    toFormState(address, {
      name: currentUser?.name,
      phone: currentUser?.phone,
    }),
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const { fieldErrors, clearAll, clearField, setErrors, getError } =
    useManualFormFieldErrors<AddressField>();
  const location = useCaptureLocation(
    address?.lat != null && address?.lng != null,
  );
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
      : getError("pincode");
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

  // Fold captured GPS coordinates into the address draft during render
  // (React's "adjust state on prop change" pattern; no sync-in-effect).
  const [syncedLocationCoords, setSyncedLocationCoords] =
    useState<typeof location.coords>(null);
  if (location.coords && location.coords !== syncedLocationCoords) {
    setSyncedLocationCoords(location.coords);
    setForm((current) => ({
      ...current,
      lat: location.coords!.lat,
      lng: location.coords!.lng,
    }));
  }

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  const setField = useCallback(
    <K extends keyof AddressFormValues>(
      field: K,
      value: AddressFormValues[K],
    ) => {
      setIsDirty(true);
      setForm((previous) => ({ ...previous, [field]: value }));
    },
    [],
  );

  const updatePincode = (raw: string) => {
    const pincode = raw.replace(/\D/g, "").slice(0, PINCODE_LENGTH);
    if (pincode !== form.pincode) clearField("pincode");
    setField("pincode", pincode);
  };

  const handleFieldInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    if (name === "pincode") updatePincode(value);
    else setField(name as keyof AddressFormValues, value);
  };
  const handleDeliveryInstructionsChange = (
    event: ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setField("deliveryInstructions", event.target.value);
  };

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!canSubmit) return;

      setFormError(null);
      clearAll();
      try {
        await onSubmit(toInput(form, hasAddresses));
        onClose();
      } catch (error) {
        const mapped = applyApiErrorsToManualForm<AddressField>(
          error,
          setErrors,
        );
        setFormError(
          mapped
            ? null
            : getFormLevelApiError(error, LABELS.couldNotSaveAddress),
        );
      }
    },
    [canSubmit, clearAll, form, hasAddresses, onClose, onSubmit, setErrors],
  );

  return {
    form,
    formError,
    fieldErrors,
    getError,
    pincodeError,
    pincodeHint,
    onRetryPincode: canRetryPincode ? retryPincode : undefined,
    location,
    canSubmit,
    disableHint,
    setField,
    handleFieldInputChange,
    handleDeliveryInstructionsChange,
    handleSubmit,
  };
}
