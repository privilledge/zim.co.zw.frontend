/**
 * Turns the Explore page's URL into what the destinations endpoint expects,
 * and builds the region dropdown. The intro writes `region`; the destinations
 * section reads it.
 */

const ALL_REGIONS = { value: 'all', label: 'All regions' } as const;

/** The selected region, or null for every region. */
export function readRegion(searchParams: URLSearchParams): string | null {
  const region = searchParams.get('region');
  return region && region !== ALL_REGIONS.value ? region : null;
}

/**
 * Every region the API has destinations in, plus the one in the URL if it is
 * not among them, so an old link still shows what it is filtered by.
 */
export function regionOptions(
  regions: readonly string[],
  current: string | null,
): readonly { value: string; label: string }[] {
  const selected = current && current !== ALL_REGIONS.value ? current : null;
  const names =
    selected && !regions.includes(selected) ? [...regions, selected] : regions;

  return [ALL_REGIONS, ...names.map((name) => ({ value: name, label: name }))];
}
