import { useState } from "react";
import { Archive } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { RowActionButton } from "../RowActions/RowActionButton.component";

/** An action component that owns its dialog, like the confirm and edit actions do. */
export function ConfirmingAction({ onConfirm }: { onConfirm: () => void }) {
  const [open, setOpen] = useState(false);
  const show = () => setOpen(true);
  const confirm = () => {
    onConfirm();
    setOpen(false);
  };

  return (
    <>
      <RowActionButton icon={Archive} label="Archive" onClick={show} />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Archive this?</DialogTitle>
          <RowActionButton icon={Archive} label="Yes" onClick={confirm} />
        </DialogContent>
      </Dialog>
    </>
  );
}
