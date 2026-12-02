/** Redelivery picker copy (B-45): a day and a window instead of free text. */
export const redeliveryLabels = {
  redeliveryPrompt: "This attempt didn't go through. Pick a new day and time:",
  redeliveryRequested: "Requested, awaiting confirmation · {slot}",
  redeliveryConfirmed: "Confirmed redelivery · {slot}",
  redeliveryQueue: "Redelivery requests",
  redeliveryQueueEmpty: "There are no pending redelivery requests.",
  redeliveryQueueError: "Could not load redelivery requests.",
  redeliveryConfirmCarrier: "Confirm carrier booking",
  redeliveryConfirmCarrierBody:
    "Record confirmation only after the carrier accepts {slot} for {trackingNumber}.",
  redeliveryDay: "Day",
  redeliveryDayPlaceholder: "Choose a day",
  redeliveryWindow: "Time window",
  redeliveryWindowPlaceholder: "Choose a time window",
  redeliveryMorning: "Morning (9am–12pm)",
  redeliveryAfternoon: "Afternoon (12pm–4pm)",
  redeliveryEvening: "Evening (4pm–8pm)",
  redeliveryConfirm: "Request redelivery",
} as const;
