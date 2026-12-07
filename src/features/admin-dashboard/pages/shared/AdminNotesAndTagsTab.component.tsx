import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { AdminNotesPanel } from "../../components/controls/AdminNotesPanel";
import { AdminTagsEditor } from "../../components/controls/AdminTagsEditor";

/** Private notes and tags: the same two panels on every user and vendor. */
export function AdminNotesAndTagsTab({
  kind,
  entityId,
}: {
  kind: "user" | "vendor";
  entityId: string;
}) {
  return (
    <div className={panel.grid}>
      <AdminNotesPanel kind={kind} entityId={entityId} />
      <AdminTagsEditor kind={kind} entityId={entityId} />
    </div>
  );
}
