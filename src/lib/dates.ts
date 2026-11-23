/**
 * Dates as the site prints them: "13 Oct 2026".
 *
 * The API sends two kinds of date. A plain date ("2026-10-13") is a calendar
 * day with no time zone, so it is read and printed in UTC to stop it slipping
 * to the day before anywhere west of Greenwich. An instant
 * ("2026-10-08T09:30:00Z") is a moment, so it is printed as the day it was in
 * Zimbabwe.
 *
 * The parts are assembled by hand because `en-ZW` puts a comma before the
 * year, which the rest of the site does not use.
 */

const PLAIN_DATE = /^\d{4}-\d{2}-\d{2}$/;

const formatters = {
  plain: new Intl.DateTimeFormat('en-ZW', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }),
  instant: new Intl.DateTimeFormat('en-ZW', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Africa/Harare',
  }),
};

const dayMonthFormatter = new Intl.DateTimeFormat('en-ZW', {
  day: '2-digit',
  month: 'short',
  timeZone: 'UTC',
});

/** Formats an ISO date or instant, or returns null if it cannot be read. */
export function formatDate(iso: string): string | null {
  const isPlain = PLAIN_DATE.test(iso);
  const date = new Date(isPlain ? `${iso}T00:00:00Z` : iso);

  if (Number.isNaN(date.getTime())) return null;

  const parts = (isPlain ? formatters.plain : formatters.instant).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '';

  return `${part('day')} ${part('month')} ${part('year')}`;
}

/**
 * A short day and month, "04 Oct", for tight lists where the year is plain
 * from context. Plain dates only, read in UTC as above.
 */
export function formatDayMonth(isoDate: string): string | null {
  if (!PLAIN_DATE.test(isoDate)) return null;

  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;

  const parts = dayMonthFormatter.formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '';

  return `${part('day')} ${part('month')}`;
}
