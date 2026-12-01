import { useQueryClient } from "@tanstack/react-query";
import { adminKeys } from "../../../api/analytics/admin.queries";
import { adminUserKeys } from "../../../api/users/users.queries";
import { useAdminCreationOperation } from "../../../hooks/shared/useAdminCreationOperation.hook";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { useApiFormErrors } from "@/shared/hooks/forms/useApiFormErrors.hook";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminApi } from "../../../api/analytics/admin.api";
import {
  AdminCreateVendorFormSchema,
  toAdminCreateVendorPayload,
  type AdminCreateVendorFormValues,
} from "./adminCreateVendor.schema";
import {
  VENDOR_CREATION_FIELD_LABELS,
  describeVendorCreation,
} from "./adminCreateVendor.review";
import { useAdminCreationReview } from "../../../hooks/shared/useAdminCreationReview.hook";

const VENDOR_SERVER_FIELDS = {
  "owner.name": "ownerName",
  "owner.email": "ownerEmail",
  "owner.phone": "ownerPhone",
  "owner.password": "ownerPassword",
  "bankDetails.bankName": "bankName",
  "bankDetails.accountHolderName": "accountHolderName",
  "bankDetails.accountNumber": "accountNumber",
  "bankDetails.ifscCode": "ifscCode",
} as const;

export function useAdminCreateVendorSubmission(
  form: UseFormReturn<AdminCreateVendorFormValues>,
) {
  const router = useRouter();
  const errorScope = useWatch({ control: form.control, name: "ownerMode" });
  const qc = useQueryClient();
  const operation = useAdminCreationOperation("VENDOR", adminApi.createVendor);
  const refreshAffected = () => {
    void qc.invalidateQueries({ queryKey: adminKeys.all });
    void qc.invalidateQueries({ queryKey: adminUserKeys.all });
    void qc.invalidateQueries({ queryKey: ["vendors"] });
  };
  const review = useAdminCreationReview(
    form,
    AdminCreateVendorFormSchema,
    VENDOR_CREATION_FIELD_LABELS,
    describeVendorCreation,
  );
  const [submitError, setSubmitError] = useState<unknown>(null);
  const { formLevelError } = useApiFormErrors(
    form,
    submitError,
    "Could not create vendor store",
    VENDOR_SERVER_FIELDS,
    errorScope,
  );

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const result = await operation.submit(toAdminCreateVendorPayload(values));
      notifySuccess(
        result.receipt
          ? "Earlier vendor creation completed; opening that store."
          : "Vendor store created in PENDING status. Onboarding email scheduled; verify KYC documents to approve.",
      );
      refreshAffected();
      const id = result.receipt?.resourceId ?? result.value?.vendor.id;
      router.push(`/admin/vendors/${id}`);
    } catch (err) {
      setSubmitError(err);
    }
  });

  const recoverCreated = () => {
    const receipt = operation.takeReceipt();
    if (receipt) {
      refreshAffected();
      router.push(`/admin/vendors/${receipt.resourceId}`);
    }
  };
  return {
    ...review,
    operation,
    recoverCreated,
    onSubmit,
    rootError: formLevelError,
  };
}
