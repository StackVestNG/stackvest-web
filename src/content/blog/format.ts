/** For example "5 December 2026". Safe to use in the browser. */
export function formatPostDate(publishedOn: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${publishedOn}T00:00:00Z`));
}
