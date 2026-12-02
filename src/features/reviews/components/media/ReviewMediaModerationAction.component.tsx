"use client";

import { Images } from "lucide-react";
import type { ReviewMediaItem } from "@/shared/api/types";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { reviewMediaGalleryStyles as styles } from "../../styles/media/reviewMediaGallery.styles";

interface ReviewMediaModerationActionProps {
  media?: readonly ReviewMediaItem[] | null;
}

/** Moderation row action: every photo and the video of a pending review, full size. */
export function ReviewMediaModerationAction({
  media,
}: ReviewMediaModerationActionProps) {
  const items = media ?? [];
  if (items.length === 0) return null;

  return (
    <AppDialog
      trigger={
        <RowActionButton
          icon={Images}
          label={formatLabel(LABELS.reviewMediaModerate, {
            count: items.length,
          })}
        />
      }
      icon={Images}
      eyebrow="Review moderation"
      title={LABELS.reviewMediaViewerTitle}
      size="xl"
      hideFooter
    >
      <AppDialogSection
        title="Submitted media"
        hint={`${items.length} item${items.length === 1 ? "" : "s"} attached`}
        icon={Images}
      >
        <ul className={styles.moderationList}>
          {items.map((item) => (
            <li key={item.url}>
              {item.type === "VIDEO" ? (
                <video
                  src={item.url}
                  className={styles.viewerMedia}
                  controls
                  preload="metadata"
                  playsInline
                />
              ) : (
                <div className={styles.viewerFrame}>
                  <MediaImage
                    src={item.url}
                    alt=""
                    sizes="(min-width: 768px) 768px, 100vw"
                    imageClassName={styles.viewerImage}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      </AppDialogSection>
    </AppDialog>
  );
}
