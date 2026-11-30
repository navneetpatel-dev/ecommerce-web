import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { nextPageOf } from "@/shared/api/client/pagination";
import { usePublicSettings } from "@/shared/hooks/usePublicSettings.hook";
import {
  GIFT_CARD_MAX_AMOUNT_INR,
  GIFT_CARD_MIN_AMOUNT_INR,
} from "../../constants/gift-cards/giftCards.constants";
import {
  giftCardsApi,
  type AdminGiftCardListParams,
  type AdminIssueGiftCardPayload,
  type MyGiftCardsSide,
} from "./giftCards.api";

export const giftCardsKeys = {
  all: ["gift-cards"] as const,
  byCode: (code: string) => [...giftCardsKeys.all, "code", code] as const,
  mine: () => [...giftCardsKeys.all, "mine"] as const,
  admin: () => [...giftCardsKeys.all, "admin"] as const,
  adminList: (params: AdminGiftCardListParams) =>
    [...giftCardsKeys.admin(), "list", params] as const,
  liability: () => [...giftCardsKeys.admin(), "liability"] as const,
};

export function useGiftCardByCode(code: string | undefined) {
  return useQuery({
    queryKey: giftCardsKeys.byCode(code ?? ""),
    queryFn: () => giftCardsApi.getByCode(code!),
    enabled: Boolean(code),
    retry: false,
  });
}

export function useMyGiftCards(side: MyGiftCardsSide) {
  return useInfiniteQuery({
    queryKey: [...giftCardsKeys.mine(), side],
    queryFn: ({ pageParam }) => giftCardsApi.mine(side, pageParam),
    initialPageParam: 1,
    getNextPageParam: nextPageOf,
  });
}

export function useResendGiftCard() {
  return useMutation({ mutationFn: (id: string) => giftCardsApi.resend(id) });
}

export function useAdminGiftCards(params: AdminGiftCardListParams) {
  return useQuery({
    queryKey: giftCardsKeys.adminList(params),
    queryFn: () => giftCardsApi.adminList(params),
    placeholderData: (previous) => previous,
  });
}

export function useGiftCardLiability() {
  return useQuery({
    queryKey: giftCardsKeys.liability(),
    queryFn: giftCardsApi.adminLiability,
  });
}

export function useCancelGiftCard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: string; reason: string; refund?: boolean }) =>
      giftCardsApi.adminCancel(input.id, input.reason, input.refund),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: giftCardsKeys.admin() });
    },
  });
}

export function useRetryGiftCardRefund() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => giftCardsApi.adminRetryRefund(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: giftCardsKeys.admin() });
    },
  });
}

export function useAdminResendGiftCard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: string; reason?: string }) =>
      giftCardsApi.adminResend(input.id, {
        reason: input.reason,
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: giftCardsKeys.admin() });
    },
  });
}

export function useExtendGiftCardExpiry() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: string; expiresAt: string; reason: string }) =>
      giftCardsApi.adminExtendExpiry(input.id, input.expiresAt, input.reason),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: giftCardsKeys.admin() });
    },
  });
}

export function useAdminIssueGiftCard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AdminIssueGiftCardPayload) =>
      giftCardsApi.adminIssue(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: giftCardsKeys.admin() });
    },
  });
}

export function useGiftCardConfig() {
  const { data } = usePublicSettings();
  return {
    enabled: data?.giftCardsEnabled !== false,
    minAmountInr: data?.giftCardMinAmountInr ?? GIFT_CARD_MIN_AMOUNT_INR,
    maxAmountInr: data?.giftCardMaxAmountInr ?? GIFT_CARD_MAX_AMOUNT_INR,
    validityDays: data?.giftCardValidityDays ?? 365,
  };
}
