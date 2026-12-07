"use client";

import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { offerUndo } from "../../utils/controls/offerUndo";
import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import {
  useAdminTagSuggestions,
  useAdminTags,
  useReplaceAdminTags,
} from "../../api/controls/adminControls.queries";
import {
  MAX_TAGS,
  isValidTag,
  normalizeTag,
} from "../../utils/controls/normalizeTag";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";

const copy = adminControlsLabels.undo;

/** The tags on one record: add one (Enter or the button), remove one, with suggestions as you type. */
export function useAdminTagsEditor(kind: AdminEntityKind, id: string) {
  const [input, setInput] = useState("");
  const tags = useAdminTags(kind, id);
  const replace = useReplaceAdminTags(kind, id);
  const suggestions = useAdminTagSuggestions(kind, normalizeTag(input));

  const current = tags.data ?? [];
  const candidate = normalizeTag(input);
  const atLimit = current.length >= MAX_TAGS;
  const invalid = candidate.length > 0 && !isValidTag(candidate);
  const canAdd =
    candidate.length > 0 &&
    !invalid &&
    !atLimit &&
    !current.includes(candidate);

  /** Offers to put the tags back as they were. */
  const undoTags = (message: string, previous: string[]) =>
    offerUndo(message, () => replace.mutateAsync(previous));

  const add = () => {
    if (!canAdd) return;
    replace.mutate([...current, candidate], {
      onSuccess: () => {
        setInput("");
        undoTags(copy.tagAdded, current);
      },
    });
  };

  return {
    tags,
    current,
    input,
    invalid,
    atLimit,
    canAdd,
    saving: replace.isPending,
    suggestions: (suggestions.data ?? []).filter(
      (tag) => !current.includes(tag),
    ),
    changeInput: (event: ChangeEvent<HTMLInputElement>) =>
      setInput(event.target.value),
    pressKey: (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      add();
    },
    pickSuggestion: (tag: string) =>
      replace.mutate([...current, tag], {
        onSuccess: () => undoTags(copy.tagAdded, current),
      }),
    add,
    remove: (tag: string) =>
      replace.mutate(
        current.filter((existing) => existing !== tag),
        { onSuccess: () => undoTags(copy.tagRemoved, current) },
      ),
  };
}
