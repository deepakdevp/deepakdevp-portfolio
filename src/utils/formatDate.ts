// Dates are plain "YYYY-MM-DD" strings in frontmatter. They are formatted from the string
// itself, never through `Date`, so the server and every visitor's browser print the same day.

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parts(date: string) {
  const [year, month, day] = date.slice(0, 10).split("-").map(Number);
  return { year, month, day };
}

// "7 March 2026", or "7 Mar 2026" when short.
export function formatDate(date: string, short = false) {
  const { year, month, day } = parts(date);
  const name = MONTHS[month - 1] ?? "";
  return `${day} ${short ? name.slice(0, 3) : name} ${year}`;
}

// "7 Mar", for lists that already show the year.
export function formatDayMonth(date: string) {
  const { month, day } = parts(date);
  return `${day} ${(MONTHS[month - 1] ?? "").slice(0, 3)}`;
}

// "2026-03" becomes "March 2026".
export function formatMonth(key: string) {
  const [year, month] = key.split("-").map(Number);
  return `${MONTHS[month - 1] ?? ""} ${year}`;
}
