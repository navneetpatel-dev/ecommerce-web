"use client";

import type { RefObject } from "react";
import { Camera } from "lucide-react";
import { motion } from "motion/react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { FormError } from "@/shared/components/forms/FormError.component";
import { TextEyebrow } from "@/shared/components/display/TextEyebrow.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import type { AccountProfile } from "../../../types/layout/types";
import { EmailVerificationStatus } from "../../personal-info/EmailVerificationStatus.component";
import { useProfileCard } from "../../../hooks/overview/useProfileCard.hook";
import { profileCardStyles as styles } from "../../../styles/overview/profileCard.styles";

interface ProfileCardProps {
  profile: Pick<
    AccountProfile,
    "name" | "email" | "emailVerified" | "avatarUrl"
  >;
  memberSince: string | null;
  avatarSrc: string | undefined;
  uploadPending: boolean;
  uploadError: Error | null;
  localError: string | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onFileSelected: (file: File | null) => void;
}

const MOTION_CONFIG = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.28, ease: [0.2, 0, 0, 1] },
} as const;

export function ProfileCard({
  profile,
  memberSince,
  avatarSrc,
  uploadPending,
  uploadError,
  localError,
  fileInputRef,
  onFileSelected,
}: ProfileCardProps) {
  const {
    avatarInitials,
    memberSinceLabel,
    uploadFormError,
    handleAvatarClick,
    handleFileInputChange,
  } = useProfileCard({
    profile,
    memberSince,
    uploadError,
    localError,
    fileInputRef,
    onFileSelected,
  });

  return (
    <motion.section
      initial={MOTION_CONFIG.initial}
      animate={MOTION_CONFIG.animate}
      transition={MOTION_CONFIG.transition}
      className={styles.card}
    >
      <div aria-hidden className={styles.topAccentBar} />
      <div className={styles.contentWrapper}>
        <div className={styles.avatarContainer}>
          <Button
            type="button"
            variant="ghost"
            onClick={handleAvatarClick}
            disabled={uploadPending}
            className={styles.avatarButton}
            title={LABELS.uploadProfilePhoto}
            aria-label={LABELS.uploadProfilePhoto}
          >
            <Avatar className={styles.avatar}>
              {avatarSrc && <AvatarImage src={avatarSrc} alt="" />}
              <AvatarFallback className={styles.avatarFallback}>
                {avatarInitials}
              </AvatarFallback>
            </Avatar>
            <span aria-hidden className={styles.avatarHoverOverlay}>
              <Camera size={16} strokeWidth={1.75} />
              <span className={styles.avatarHoverText}>
                {uploadPending ? "Uploading..." : "Change"}
              </span>
            </span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAvatarClick}
            disabled={uploadPending}
            className={styles.changePhotoButton}
          >
            <Camera size={12} strokeWidth={1.75} aria-hidden />
            <span>{uploadPending ? "Uploading..." : "Change photo"}</span>
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            // B-63: named like the avatar button that opens it, and out of the tab order.
            aria-label={LABELS.uploadProfilePhoto}
            tabIndex={-1}
            className={styles.fileInput}
            onChange={handleFileInputChange}
          />
        </div>

        <div className={styles.detailsWrapper}>
          <div className={styles.identityHeading}>
            <TextEyebrow brand className={styles.profileEyebrow}>
              {LABELS.profile}
            </TextEyebrow>
            <h2 className={styles.nameHeading}>{profile.name}</h2>
          </div>
          <div className={styles.emailRow}>
            <p className={styles.emailText}>{profile.email}</p>
            <EmailVerificationStatus emailVerified={profile.emailVerified} />
          </div>
          {memberSinceLabel && (
            <p className={styles.memberSinceNotice}>{memberSinceLabel}</p>
          )}
          <div className={styles.uploadFeedback}>
            <p className={styles.uploadHint}>{LABELS.uploadProfilePhotoHint}</p>
            <FormError error={uploadFormError} fallback={LABELS.uploadFailed} />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
