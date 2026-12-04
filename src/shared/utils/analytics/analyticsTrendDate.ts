const monthFormatter = new Intl.DateTimeFormat("en-IN", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const dayFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export function formatAnalyticsMonth(date: string) {
  return monthFormatter.format(new Date(`${date}T00:00:00Z`));
}

export function formatAnalyticsDay(date: string) {
  return dayFormatter.format(new Date(`${date}T00:00:00Z`));
}
