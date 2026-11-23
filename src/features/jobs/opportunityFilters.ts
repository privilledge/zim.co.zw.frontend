import type { JobSearchParams } from '@/features/jobs/jobResponse';

/**
 * Reads the opportunity list's selection out of the URL.
 *
 * Filtering and sorting happen on the server now. What is left here is
 * turning search parameters into the query `GET /jobs` expects, and the
 * labels for the controls. The header and the results section both use it, so
 * they agree on what a parameter means.
 *
 * `page` in the URL counts from 1, as on the search page, because people read
 * and share these links. The API counts from 0; the conversion happens in
 * `toJobSearchParams` and nowhere else.
 */

/** Cards per page. A multiple of both grid widths (two and three columns). */
export const PAGE_SIZE = 18;

export const sortOptions = [
  { value: 'soonest', label: 'Deadline soonest' },
  { value: 'latest', label: 'Deadline latest' },
] as const;

type SortValue = (typeof sortOptions)[number]['value'];

/** The tail of the count line, e.g. "…, soonest deadline first". */
export const sortDescriptions: Record<SortValue, string> = {
  soonest: 'soonest deadline first',
  latest: 'latest deadline first',
};

const ALL_LOCATIONS = { value: 'all', label: 'All locations' } as const;
const ALL_CATEGORIES = { value: 'all', label: 'All categories' } as const;

export interface OpportunitySelection {
  /** An `OpportunityType`, or null for no type filter. */
  type: string | null;
  /** A category name as the API lists it, or null for every category. */
  category: string | null;
  q: string;
  /** A location name, or null for all locations. */
  location: string | null;
  sort: SortValue;
  /** Counts from 1. */
  page: number;
}

function isSortValue(value: string | null): value is SortValue {
  return value === 'soonest' || value === 'latest';
}

export function readSelection(searchParams: URLSearchParams): OpportunitySelection {
  const location = searchParams.get('location');
  const category = searchParams.get('category');
  const sort = searchParams.get('sort');
  const page = Number(searchParams.get('page'));

  return {
    type: searchParams.get('type'),
    category: category && category !== ALL_CATEGORIES.value ? category : null,
    q: searchParams.get('q')?.trim() ?? '',
    location: location && location !== ALL_LOCATIONS.value ? location : null,
    sort: isSortValue(sort) ? sort : 'soonest',
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  };
}

/**
 * Only jobs have a feed so far. Any other type chip is a selection the server
 * cannot answer, so the page says so instead of asking.
 */
export function selectsJobs(selection: OpportunitySelection): boolean {
  return selection.type === null || selection.type === 'job';
}

export function toJobSearchParams(selection: OpportunitySelection): JobSearchParams {
  return {
    q: selection.q || undefined,
    location: selection.location ?? undefined,
    category: selection.category ?? undefined,
    sort: selection.sort,
    page: selection.page - 1,
    size: PAGE_SIZE,
  };
}

/**
 * The location dropdown: every town the API says has open jobs, plus the one
 * in the URL if the API no longer lists it (its last job closed, or the link
 * is old). Without that, the dropdown would show "All locations" while the
 * list was still filtered.
 */
export function locationOptions(
  locations: readonly string[],
  current: string | null,
): readonly { value: string; label: string }[] {
  const names =
    current && !locations.includes(current) ? [...locations, current] : locations;

  return [ALL_LOCATIONS, ...names.map((name) => ({ value: name, label: name }))];
}

/**
 * The category dropdown: every category the API says has open jobs, plus the
 * one in the URL if it is not among them, for the same reason as locations.
 */
export function categoryOptions(
  categories: readonly string[],
  current: string | null,
): readonly { value: string; label: string }[] {
  const names =
    current && !categories.includes(current) ? [...categories, current] : categories;

  return [ALL_CATEGORIES, ...names.map((name) => ({ value: name, label: name }))];
}
