/** Pausing, resuming, and why a listing is not on sale. */
export const listingStateLabels = {
  pauseListing: "Pause listing",
  resumeListing: "Resume listing",
  pauseListingTitle: "Pause {name}?",
  pauseListingBody:
    "It leaves the shop now. You can resume it at any time without another approval.",
  resumeListingTitle: "Resume {name}?",
  resumeListingBody: "It goes back on sale straight away.",
  archiveReasonLabel: "Reason sent to the vendor",
  archiveReasonHint: "Enter at least 10 characters. The vendor will read this.",
  listingPaused: "Listing paused.",
  listingResumed: "Listing back on sale.",
  listingOffSale: "Off sale",
  listingPausedByYou: "By you. Not shown to shoppers.",
  listingPausedBySeller: "By the seller. Not shown to shoppers.",
  listingCategoryArchived:
    "Its category is archived. Move it to an active category to sell it.",
  listingArchivedForVendor: "By the platform: {reason}",
  listingArchivedForPlatform: "Archived because: {reason}",
} as const;
