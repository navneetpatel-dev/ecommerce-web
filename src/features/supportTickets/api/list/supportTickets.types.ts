import type {
  SupportTicketCategory,
  SupportTicketPriority,
  SupportTicketStatus,
  TicketAttachmentType,
  TicketSenderRole,
} from "@/shared/constants/statuses";

export type TicketAttachment = {
  id?: string;
  ticketId?: string;
  messageId?: string | null;
  url: string;
  type: TicketAttachmentType;
  durationSeconds?: number | null;
  createdAt?: string;
};

export type TicketAttachmentInput = {
  url: string;
  type: TicketAttachmentType;
  durationSeconds?: number | null;
};

export type TicketMessage = {
  id: string;
  ticketId: string;
  senderId: string;
  senderRole: TicketSenderRole;
  senderName: string | null;
  postedOnBehalf?: boolean;
  body: string;
  createdAt: string;
  attachments: TicketAttachment[];
};

export type SupportTicket = {
  id: string;
  ticketNumber: string;
  customerId: string;
  customerName: string | null;
  sellerIsReporter?: boolean;
  subject: string;
  description: string;
  category: SupportTicketCategory;
  relatedOrderId: string | null;
  relatedVendorId: string | null;
  vendorName: string | null;
  priority: SupportTicketPriority;
  status: SupportTicketStatus;
  assignedToId: string | null;
  assignedToName: string | null;
  firstResponseAt: string | null;
  resolvedAt: string | null;
  closedAt: string | null;
  customerSatisfactionRating: number | null;
  createdAt: string;
  updatedAt: string;
  latestMessagePreview?: string | null;
  hasUnread?: boolean;
  messages?: TicketMessage[];
  attachments?: TicketAttachment[];
  imageAttachmentCount?: number;
  videoAttachmentCount?: number;
};

export type CreateSupportTicketBody = {
  subject: string;
  description: string;
  category: SupportTicketCategory;
  relatedOrderId?: string | null;
  relatedVendorId?: string | null;
  attachmentUrls?: TicketAttachmentInput[];
};

export type ReplySupportTicketBody = {
  body: string;
  attachmentUrls?: TicketAttachmentInput[];
};
