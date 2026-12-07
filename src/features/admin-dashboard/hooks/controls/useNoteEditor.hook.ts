"use client";

import { useState, type ChangeEvent } from "react";
import type { AdminNote } from "../../types/controls/adminControls.types";

/** The in-place edit of one note: whether it is being edited, the draft text, and saving or abandoning it. */
export function useNoteEditor(
  note: AdminNote,
  onSave: (noteId: string, body: string) => Promise<unknown>,
) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(note.body);

  const startEditing = () => {
    setText(note.body);
    setEditing(true);
  };
  const stopEditing = () => setEditing(false);
  const save = async () => {
    await onSave(note.id, text);
    setEditing(false);
  };
  const changeText = (event: ChangeEvent<HTMLTextAreaElement>) =>
    setText(event.target.value);

  return { editing, text, startEditing, stopEditing, save, changeText };
}
