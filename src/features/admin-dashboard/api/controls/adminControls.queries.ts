import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { adminControlsLabels as copy } from "@/shared/constants/labels/adminControls";
import {
  adminActivityApi,
  adminAccountApi,
  adminNotesApi,
  adminSessionsApi,
  adminTagsApi,
} from "./adminControls.api";
import type {
  AdminEntityKind,
  AdminMessagePayload,
} from "../../types/controls/adminControls.types";

export const adminControlKeys = {
  notes: (kind: AdminEntityKind, id: string) =>
    ["admin", "notes", kind, id] as const,
  tags: (kind: AdminEntityKind, id: string) =>
    ["admin", "tags", kind, id] as const,
  tagSuggestions: (kind: AdminEntityKind, q: string) =>
    ["admin", "tag-suggestions", kind, q] as const,
  activity: (kind: AdminEntityKind, id: string, page: number, limit = 10) =>
    ["admin", "activity", kind, id, page, limit] as const,
  sessions: (kind: AdminEntityKind, id: string) =>
    ["admin", "sessions", kind, id] as const,
};

export function useAdminNotes(
  kind: AdminEntityKind,
  id: string,
  page = 1,
  limit = 10,
) {
  return useQuery({
    queryKey: [...adminControlKeys.notes(kind, id), page, limit],
    queryFn: () => adminNotesApi.list(kind, id, page, limit),
    placeholderData: (previous) => previous,
  });
}

/** Every note mutation refreshes the list; failures show a toast with the API's own words. */
export function useAdminNoteMutations(kind: AdminEntityKind, id: string) {
  const qc = useQueryClient();
  const refresh = () =>
    qc.invalidateQueries({ queryKey: adminControlKeys.notes(kind, id) });
  const fail = (err: unknown) =>
    notifyError(getApiErrorMessage(err, copy.noteFailed));
  return {
    add: useMutation({
      mutationFn: (payload: { body: string; pinned?: boolean }) =>
        adminNotesApi.create(kind, id, payload),
      onSuccess: () => {
        notifySuccess(copy.noteAdded);
        void refresh();
      },
      onError: fail,
    }),
    edit: useMutation({
      mutationFn: (args: { noteId: string; body?: string; pinned?: boolean }) =>
        adminNotesApi.update(args.noteId, {
          body: args.body,
          pinned: args.pinned,
        }),
      onSuccess: () => void refresh(),
      onError: fail,
    }),
    remove: useMutation({
      mutationFn: (noteId: string) => adminNotesApi.remove(noteId),
      onSuccess: () => {
        notifySuccess(copy.noteDeleted);
        void refresh();
      },
      onError: fail,
    }),
  };
}

export function useAdminTags(kind: AdminEntityKind, id: string) {
  return useQuery({
    queryKey: adminControlKeys.tags(kind, id),
    queryFn: () => adminTagsApi.list(kind, id),
  });
}

export function useAdminTagSuggestions(kind: AdminEntityKind, q: string) {
  return useQuery({
    queryKey: adminControlKeys.tagSuggestions(kind, q),
    queryFn: () => adminTagsApi.suggestions(kind, q),
    staleTime: 30_000,
  });
}

export function useReplaceAdminTags(kind: AdminEntityKind, id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (tags: string[]) => adminTagsApi.replace(kind, id, tags),
    onSuccess: (tags) => {
      qc.setQueryData(adminControlKeys.tags(kind, id), tags);
      void qc.invalidateQueries({
        queryKey: ["admin", "tag-suggestions", kind],
      });
    },
    onError: (err) => notifyError(getApiErrorMessage(err, copy.tagsFailed)),
  });
}

export function useAdminActivity(
  kind: AdminEntityKind,
  id: string,
  page: number,
  limit = 10,
) {
  return useQuery({
    queryKey: adminControlKeys.activity(kind, id, page, limit),
    queryFn: () => adminActivityApi.list(kind, id, page, limit),
    placeholderData: (previous) => previous,
  });
}

export function useAdminSessions(
  kind: AdminEntityKind,
  id: string,
  page: number,
  limit: number,
) {
  return useQuery({
    // The page comes last, so ending a session still refreshes every page.
    queryKey: [...adminControlKeys.sessions(kind, id), page, limit] as const,
    queryFn: () => adminSessionsApi.list(kind, id, page, limit),
    placeholderData: (previous) => previous,
  });
}

export function useRevokeAdminSession(kind: AdminEntityKind, id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (family: string) => adminSessionsApi.revoke(kind, id, family),
    onSuccess: () => {
      notifySuccess(copy.sessionEnded);
      void qc.invalidateQueries({
        queryKey: adminControlKeys.sessions(kind, id),
      });
      void qc.invalidateQueries({ queryKey: ["admin", "activity", kind, id] });
    },
    onError: (err) => notifyError(getApiErrorMessage(err, copy.sessionFailed)),
  });
}

/** After sessions end or activity is written, these lists are stale. */
export function invalidateAdminSecurity(
  qc: ReturnType<typeof useQueryClient>,
  kind: AdminEntityKind,
  id: string,
) {
  void qc.invalidateQueries({ queryKey: adminControlKeys.sessions(kind, id) });
  void qc.invalidateQueries({ queryKey: ["admin", "activity", kind, id] });
}

export function useSendAdminMessage(kind: AdminEntityKind, id: string) {
  return useMutation({
    mutationFn: (payload: AdminMessagePayload) =>
      adminAccountApi.message(kind, id, payload),
  });
}
