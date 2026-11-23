import { useRef } from 'react';
import { useSearchParams } from 'react-router';

import { MapPinIcon } from '@/components/icons';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Pagination } from '@/components/ui/Pagination';
import { SelectPill } from '@/components/ui/SelectPill';
import {
  DestinationGrid,
  DestinationGridSkeleton,
} from '@/features/explore/DestinationGrid';
import { readRegion, regionOptions } from '@/features/explore/exploreFilters';
import { useDestinationRegions, useDestinations } from '@/features/explore/useExplore';

/** Cards per page. A multiple of both grid widths (two and three columns). */
const PAGE_SIZE = 24;

const messageClassName =
  'border-border bg-surface rounded-card text-muted mt-8 border p-10 text-center text-sm';

/**
 * Every destination, filterable by region and paged. The Explore page shows
 * the first nine and links here for the rest.
 *
 * Region and page live in the URL, as on every list on the site, so a
 * filtered view can be shared. Changing the region goes back to page 1.
 */
export function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const listRef = useRef<HTMLDivElement>(null);
  const region = readRegion(searchParams);
  const pageParam = Number(searchParams.get('page'));
  const page = Number.isInteger(pageParam) && pageParam >= 1 ? pageParam : 1;

  const { data: regions = [] } = useDestinationRegions();
  const { data, error, isPending, isError, isPlaceholderData, refetch } = useDestinations(
    {
      region: region ?? undefined,
      page: page - 1,
      size: PAGE_SIZE,
    },
  );

  function goToPage(next: number) {
    const params = new URLSearchParams(searchParams);
    if (next === 1) params.delete('page');
    else params.set('page', String(next));
    setSearchParams(params);
    listRef.current?.scrollIntoView({ block: 'start' });
  }

  let body: React.ReactNode;

  if (isPending) {
    body = <DestinationGridSkeleton />;
  } else if (isError) {
    body = (
      <div className={messageClassName} role="alert">
        <p className="text-foreground font-medium">Destinations could not be loaded.</p>
        <p className="mt-1.5">{error.message}</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="text-primary hover:text-primary-hover mt-3 font-medium underline underline-offset-4"
        >
          Try again
        </button>
      </div>
    );
  } else if (data.content.length === 0) {
    body = (
      <p className={messageClassName}>
        {region
          ? `No destinations are listed in ${region} yet.`
          : 'No destinations are listed yet.'}
      </p>
    );
  } else {
    body = (
      <>
        <DestinationGrid destinations={data.content} stale={isPlaceholderData} />
        <Pagination
          page={page}
          pageCount={data.totalPages}
          onChange={goToPage}
          label="Destination pages"
          className="mt-8"
        />
      </>
    );
  }

  return (
    <>
      <section className="max-w-content px-page-gutter mx-auto pt-6 pb-10">
        <Breadcrumb
          crumbs={[
            { label: 'Explore Zimbabwe', to: '/explore' },
            { label: 'All destinations' },
          ]}
        />

        <h1 className="text-page-title mt-6 font-serif font-bold">All destinations</h1>
        <p className="text-muted mt-4 max-w-2xl leading-relaxed">
          Every destination listed by the Zimbabwe Tourism Authority, in their order.
          Choose a region to narrow the list.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <SelectPill
            param="region"
            label="Filter destinations by region"
            options={regionOptions(regions, searchParams.get('region'))}
            defaultValue="all"
            Icon={MapPinIcon}
            resets={['page']}
          />
        </div>
      </section>

      <section className="bg-surface-sunken border-border border-y">
        <div
          ref={listRef}
          className="max-w-content px-page-gutter mx-auto scroll-mt-24 py-12"
        >
          <p className="text-muted text-xs" role="status">
            {data && data.totalElements > 0
              ? `${data.totalElements} destination${data.totalElements === 1 ? '' : 's'}${region ? ` in ${region}` : ''}`
              : ''}
          </p>
          {body}
        </div>
      </section>
    </>
  );
}
