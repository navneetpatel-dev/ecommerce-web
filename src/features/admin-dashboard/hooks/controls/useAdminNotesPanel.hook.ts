"use client";

import { useState } from "react";
import {
  useAdminNoteMutations,
  useAdminNotes,
} from "../../api/controls/adminControls.queries";
import { usePager } from "./usePager.hook";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";

export const NOTE_MAX_LENGTH = 2000;
const NOTES_PAGE_SIZE = 5;

/** The notes list, the draft being written, and the one note being edited. */
export function useAdminNotesPanel(kind: AdminEntityKind, id: string) {
  const pager = usePager();
  const { page } = pager;
  const [draft, setDraft] = useState("");
  const [pinDraft, setPinDraft] = useState(false);
  const notes = useAdminNotes(kind, id, page, NOTES_PAGE_SIZE);
  const { add, edit, remove } = useAdminNoteMutations(kind, id);

  const draftReady = draft.trim().length > 0 && draft.length <= NOTE_MAX_LENGTH;

  const submitDraft = () => {
    if (!draftReady) return;
    add.mutate(
      { body: draft.trim(), pinned: pinDraft },
      {
        onSuccess: () => {
          setDraft("");
          setPinDraft(false);
          pager.reset();
        },
      },
    );
  };

  pager.clamp(notes.isPlaceholderData ? undefined : notes.data?.totalPages);

  return {
    notes,
    page,
    goPrevious: pager.goPrevious,
    goNext: pager.goNext,
    draft,
    setDraft,
    pinDraft,
    setPinDraft,
    draftReady,
    submitting: add.isPending,
    submitDraft,
    saveEdit: (noteId: string, body: string) =>
      edit.mutateAsync({ noteId, body: body.trim() }),
    togglePin: (noteId: string, pinned: boolean) =>
      edit.mutate({ noteId, pinned }),
    removeNote: (noteId: string) => remove.mutateAsync(noteId),
  };
}
