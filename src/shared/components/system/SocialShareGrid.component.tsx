"use client";

import { Share2, Mail } from "lucide-react";
import {
  WhatsAppIcon,
  FacebookIcon,
  TwitterIcon,
  TelegramIcon,
  PinterestIcon,
  LinkedInIcon,
} from "./SocialIcons";
import type { SocialPlatform } from "@/shared/utils/sharing/socialShare";
import { shareDialogStyles as styles } from "@/shared/styles/system/shareDialog.styles";

interface SocialShareGridProps {
  onShareSocial: (platform: SocialPlatform) => void;
  onShareNative?: () => void;
  hasNativeShare?: boolean;
}

export function SocialShareGrid({
  onShareSocial,
  onShareNative,
  hasNativeShare,
}: SocialShareGridProps) {
  return (
    <div className={styles.channelGrid}>
      <button
        type="button"
        onClick={() => onShareSocial("whatsapp")}
        className={styles.channelButton}
        aria-label="Share on WhatsApp"
      >
        <div className={styles.channelIcon}>
          <WhatsAppIcon className={styles.channelGlyph} />
        </div>
        <span className={styles.channelLabel}>WhatsApp</span>
      </button>

      <button
        type="button"
        onClick={() => onShareSocial("facebook")}
        className={styles.channelButton}
        aria-label="Share on Facebook"
      >
        <div className={styles.channelIcon}>
          <FacebookIcon className={styles.channelGlyph} />
        </div>
        <span className={styles.channelLabel}>Facebook</span>
      </button>

      <button
        type="button"
        onClick={() => onShareSocial("twitter")}
        className={styles.channelButton}
        aria-label="Share on X"
      >
        <div className={styles.channelIcon}>
          <TwitterIcon className={styles.compactChannelGlyph} />
        </div>
        <span className={styles.channelLabel}>X</span>
      </button>

      <button
        type="button"
        onClick={() => onShareSocial("telegram")}
        className={styles.channelButton}
        aria-label="Share on Telegram"
      >
        <div className={styles.channelIcon}>
          <TelegramIcon className={styles.channelGlyph} />
        </div>
        <span className={styles.channelLabel}>Telegram</span>
      </button>

      <button
        type="button"
        onClick={() => onShareSocial("pinterest")}
        className={styles.channelButton}
        aria-label="Share on Pinterest"
      >
        <div className={styles.channelIcon}>
          <PinterestIcon className={styles.channelGlyph} />
        </div>
        <span className={styles.channelLabel}>Pinterest</span>
      </button>

      <button
        type="button"
        onClick={() => onShareSocial("linkedin")}
        className={styles.channelButton}
        aria-label="Share on LinkedIn"
      >
        <div className={styles.channelIcon}>
          <LinkedInIcon className={styles.compactChannelGlyph} />
        </div>
        <span className={styles.channelLabel}>LinkedIn</span>
      </button>

      <button
        type="button"
        onClick={() => onShareSocial("email")}
        className={styles.channelButton}
        aria-label="Share via Email"
      >
        <div className={styles.channelIcon}>
          <Mail className={styles.compactChannelGlyph} />
        </div>
        <span className={styles.channelLabel}>Email</span>
      </button>

      {hasNativeShare && onShareNative ? (
        <button
          type="button"
          onClick={onShareNative}
          className={styles.channelButton}
          aria-label="More sharing options"
        >
          <div className={styles.channelIcon}>
            <Share2 className={styles.compactChannelGlyph} />
          </div>
          <span className={styles.channelLabel}>More</span>
        </button>
      ) : null}
    </div>
  );
}
