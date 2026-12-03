import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { BUG_ATTACHMENT_TYPE } from "@/shared/constants/statuses";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import type { BugAttachment } from "../../../api/list/bugReports.api";
import { bugReportDetailStyles } from "../../../styles/detail/bugReportDetail.styles";

export function AttachmentGrid({
  attachments,
}: {
  attachments?: BugAttachment[];
}) {
  if (!attachments?.length) return null;
  const images = attachments.filter(
    (item) => item.type !== BUG_ATTACHMENT_TYPE.SCREEN_RECORDING,
  );
  const items = images.map((item, index) => ({
    id: item.id ?? String(index),
    url: item.url,
  }));
  return (
    <ul className={bugReportDetailStyles.attachmentGrid}>
      {attachments.map((item) => (
        <li
          key={item.id ?? item.url}
          className={bugReportDetailStyles.attachmentItem}
        >
          {item.type === BUG_ATTACHMENT_TYPE.SCREEN_RECORDING ? (
            <video
              src={item.url}
              className={bugReportDetailStyles.attachmentImg}
              muted
              playsInline
              preload="metadata"
              controls
              aria-label={LABELS.screenRecording}
            />
          ) : (
            <ImageViewerTrigger
              items={items}
              index={images.indexOf(item)}
              className="relative block h-full w-full"
            >
              <MediaImage
                src={item.url}
                alt=""
                sizes="(min-width: 640px) 25vw, 33vw"
                imageClassName={bugReportDetailStyles.attachmentImg}
              />
            </ImageViewerTrigger>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ContextRow({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className={bugReportDetailStyles.attachmentWrap}>
      <dt className={bugReportDetailStyles.attachmentLabel}>{label}</dt>
      <dd
        className={cn(
          bugReportDetailStyles.attachmentValue,
          mono && bugReportDetailStyles.attachmentValueMono,
        )}
      >
        {value}
      </dd>
    </div>
  );
}
