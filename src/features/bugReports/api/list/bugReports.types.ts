import type {
  BugAffectedModule,
  BugAttachmentType,
  BugReporterRole,
  BugReportSeverity,
  BugReportStatus,
} from "@/shared/constants/statuses";

export type BugAttachment = {
  id?: string;
  url: string;
  type: BugAttachmentType;
  durationSeconds?: number | null;
  createdAt?: string;
};

export type BugAttachmentInput = {
  url: string;
  type: BugAttachmentType;
  durationSeconds?: number | null;
};

export type BugComment = {
  id: string;
  bugReportId: string;
  authorId: string;
  authorName: string | null;
  body: string;
  reporterVisible?: boolean;
  createdAt: string;
};

export type BugTimelineEntry = {
  action: string;
  createdAt: string;
  status: string | null;
  from: string | null;
  to: string | null;
  automated: boolean;
  duplicateOfReportNumber: string | null;
};

export type BugReport = {
  id: string;
  reportNumber: string;
  reporterId: string;
  reporterName: string | null;
  reporterRole: BugReporterRole;
  title: string;
  description: string;
  stepsToReproduce: string | null;
  severity: BugReportSeverity | null;
  status: BugReportStatus;
  duplicateOfId: string | null;
  duplicateOfReportNumber?: string | null;
  duplicateOfStatus?: BugReportStatus | null;
  assignedToId: string | null;
  assignedToName: string | null;
  affectedModule: BugAffectedModule;
  pageUrl: string | null;
  userAgent: string | null;
  browserName: string | null;
  osName: string | null;
  deviceType: string | null;
  appVersion: string | null;
  userId: string;
  userRole: string;
  occurredAt: string;
  triagedAt: string | null;
  inProgressAt?: string | null;
  resolvedAt: string | null;
  verifiedAt?: string | null;
  wontFixReason: string | null;
  createdAt: string;
  updatedAt: string;
  attachments?: BugAttachment[];
  comments?: BugComment[];
  timeline?: BugTimelineEntry[];
};

export type CreateBugReportBody = {
  title: string;
  description: string;
  stepsToReproduce?: string | null;
  attachmentUrls?: BugAttachmentInput[];
};
