import { useSearchParams } from 'react-router';

import { PhotoBand } from '@/components/layout/PhotoBand';
import { FilterIcon, MapPinIcon } from '@/components/icons';
import { FilterChips } from '@/components/ui/FilterChips';
import { SelectPill } from '@/components/ui/SelectPill';
import { jobsIntro, opportunityTypes } from '@/features/jobs/jobsContent';
import { opportunityTypeIcons } from '@/features/jobs/iconMaps';
import {
  categoryOptions,
  locationOptions,
  readSelection,
  sortOptions,
} from '@/features/jobs/opportunityFilters';
import { useJobCategories, useJobLocations } from '@/features/jobs/useJobs';

/** Changing any filter starts the list again from page 1. */
const RESETS = ['page'] as const;

/**
 * The page opening and the controls that scope the list below it: the type
 * chips, then dropdowns for category, location and sort.
 *
 * All of them write to search parameters, so a filtered view can be linked to
 * and the results section can read the selection without this component
 * passing anything down. Categories and locations come from the jobs API, so
 * one appears once it has an open job and drops out when its last one closes.
 * Until they arrive, each dropdown offers only its "All" option.
 *
 * There can be a few dozen categories, which is why they sit in a dropdown
 * rather than in the chip row.
 */
export function JobsIntro() {
  const [searchParams] = useSearchParams();
  const { data: categories = [] } = useJobCategories();
  const { data: locations = [] } = useJobLocations();
  const selection = readSelection(searchParams);

  const typeOptions = opportunityTypes.map((type) => ({
    value: type.value,
    label: type.label,
    Icon: opportunityTypeIcons[type.value],
  }));

  return (
    <PhotoBand photo={jobsIntro.photo}>
      <section className="max-w-content px-page-gutter mx-auto pt-12 pb-12 lg:pt-16">
        <p className="text-kicker text-muted font-semibold uppercase">
          {jobsIntro.kicker}
        </p>

        <h1 className="text-page-title mt-5 font-serif font-bold">{jobsIntro.title}</h1>

        <p className="text-muted mt-5 max-w-2xl leading-relaxed">
          {jobsIntro.description}
        </p>

        <FilterChips
          param="type"
          label="Filter by opportunity type"
          options={typeOptions}
          className="mt-8"
          resets={RESETS}
        />

        <div className="mt-3 flex flex-wrap gap-2">
          <SelectPill
            param="category"
            label="Filter by category"
            options={categoryOptions(categories, selection.category)}
            defaultValue="all"
            Icon={FilterIcon}
            resets={RESETS}
          />
          <SelectPill
            param="location"
            label="Filter by location"
            options={locationOptions(locations, selection.location)}
            defaultValue="all"
            Icon={MapPinIcon}
            resets={RESETS}
          />
          <SelectPill
            param="sort"
            label="Sort by deadline"
            options={sortOptions}
            defaultValue="soonest"
            resets={RESETS}
          />
        </div>
      </section>
    </PhotoBand>
  );
}
