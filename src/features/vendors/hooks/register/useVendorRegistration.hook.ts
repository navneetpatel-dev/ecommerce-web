import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { vendorsApi } from "../../api/directory/vendors.api";
import { authApi } from "@/features/auth";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { navigate } from "@/shared/utils/navigation/navigate";
import { PATHS } from "@/shared/constants/paths/paths";
import { persistSessionUser } from "@/shared/api/client/sessionAdapter";
import { STORAGE_KEYS } from "@/shared/constants/storage/storage";
import type { VendorRegisterInput } from "../../schemas/register/vendor.schema";
import type { CurrentUser } from "@/shared/api/types";

function persistSession(_accessToken: string, user: CurrentUser) {
  persistSessionUser(user);
}

export function useVendorRegistration() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation({
    mutationFn: async (body: VendorRegisterInput) => {
      const result = await vendorsApi.register({
        businessName: body.businessName,
        entityType: body.entityType,
        categoryIds: body.categoryIds,
        gstNumber: body.gstNumber,
        description: body.description,
        panHolderName: body.panHolderName,
        bankAccountHolderName: body.bankAccountHolderName,
        bankDetails: {
          bankName: body.bankName,
          accountHolderName: body.accountHolderName,
          accountNumber: body.accountNumber,
          ifscCode: body.ifscCode,
        },
      });

      // Creation has committed. A session-refresh failure must not invite another registration.
      let signInRequired = false;
      try {
        const refreshed = await authApi.refresh();
        const me = await authApi.me();
        setSession(refreshed.accessToken, me);
        persistSession(refreshed.accessToken, me);
      } catch {
        signInRequired = true;
        useAuthStore.getState().clearSession();
      }
      if (result.nameMismatchWarning && typeof window !== "undefined") {
        try {
          sessionStorage.setItem(STORAGE_KEYS.KYC_NAME_MISMATCH_WARNING, "1");
        } catch {
          /* Advisory only. */
        }
      }

      return { ...result, signInRequired };
    },
    onSuccess: (result) => {
      if (result.signInRequired)
        notifySuccess("Store created. Sign in again to complete its setup.");
      navigate(
        router,
        result.signInRequired
          ? PATHS.loginWithRedirect(PATHS.vendor.shopSettings)
          : PATHS.vendor.shopSettings,
      );
    },
  });
}
