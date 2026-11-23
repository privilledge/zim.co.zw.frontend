import { useRef } from 'react';
import { useSearchParams } from 'react-router';

import { Pagination } from '@/components/ui/Pagination';
import { opportunityTypes } from '@/features/jobs/jobsContent';
import { OpportunityCard } from '@/features/jobs/OpportunityCard';
import {
  PAGE_SIZE,
  readSelection,
  selectsJobs,
  sortDescriptions,
  toJobSearchParams,
} from '@/features/jobs/opportunityFilters';
import { useJobs } from '@/features/jobs/useJobs';

const messageClassName =
  'border-border bg-surface rounded-card text-muted mt-6 border p-10 text-center text-sm';

/**
 * The opportunity list, one page at a time from the jobs API.
 *
 * Everything it shows is driven by the search parameters the intro writes, so
 * a filtered, sorted, paged view is a link that can be shared. The deadline is
 * the reason this page exists, so it gets a pill of its own on every card and
 * the ones near enough to act on are highlighted rather than left to be
 * spotted.
 */
export function OpportunitiesSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sectionRef = useRef<HTMLElement>(null);
  const selection = readSelection(searchParams);
  const hasFeed = selectsJobs(selection);
  const { data, error, isPending, isError, isPlaceholderData, refetch } = useJobs(
    toJobSearchParams(selection),
    { enabled: hasFeed },
  );

  function goToPage(next: number) {
    const params = new URLSearchParams(searchParams);
    if (next === 1) params.delete('page');
    else params.set('page', String(next));
    setSearchParams(params);
    sectionRef.current?.scrollIntoView({ block: 'start' });
  }

  function showJobs() {
    const params = new URLSearchParams(searchParams);
    params.delete('type');
    params.delete('page');
    setSearchParams(params, { replace: true });
  }

  let status = '';
  let body: React.ReactNode;

  if (!hasFeed) {
    const typeLabel =
      opportunityTypes.find((type) => type.value === selection.type)?.label ?? 'These';

    body = (
      <div className={messageClassName}>
        <p>
          {typeLabel} listings are not on the platform yet. For now this page lists jobs.
        </p>
        <button
          type="button"
          onClick={showJobs}
          className="text-primary hover:text-primary-hover mt-3 font-medium underline underline-offset-4"
        >
          Show jobs
        </button>
      </div>
    );
  } else if (isPending) {
    status = 'Loading opportunities...';
    body = (
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3" aria-hidden>
        {Array.from({ length: 6 }, (_, index) => (
          <li
            key={index}
            className="border-border bg-surface rounded-card h-64 animate-pulse border motion-reduce:animate-none"
          />
        ))}
      </ul>
    );
  } else if (isError) {
    body = (
      <div className={messageClassName} role="alert">
        <p className="text-foreground font-medium">We could not load opportunities.</p>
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
    const filtered =
      selection.q !== '' || selection.location !== null || selection.category !== null;

    body =
      data.totalElements > 0 ? (
        <div className={messageClassName}>
          <p>That page is past the end of the list.</p>
          <button
            type="button"
            onClick={() => goToPage(1)}
            className="text-primary hover:text-primary-hover mt-3 font-medium underline underline-offset-4"
          >
            Go to the first page
          </button>
        </div>
      ) : (
        <p className={messageClassName}>
          {filtered
            ? 'No opportunities match those filters.'
            : 'There are no open jobs listed right now.'}
        </p>
      );
  } else {
    const first = data.page * PAGE_SIZE + 1;
    const last = first + data.content.length - 1;
    const matching = selection.q ? ` matching "${selection.q}"` : '';

    status = `Showing ${first}–${last} of ${data.totalElements} opportunities${matching}, ${sortDescriptions[selection.sort]}`;
    body = (
      <>
        <ul
          className={`mt-6 grid gap-4 transition-opacity md:grid-cols-2 lg:grid-cols-3 ${
            isPlaceholderData ? 'opacity-60' : ''
          }`}
          aria-busy={isPlaceholderData}
        >
          {data.content.map((job) => (
            <li key={job.id}>
              <OpportunityCard job={job} />
            </li>
          ))}
        </ul>

        <Pagination
          page={selection.page}
          pageCount={data.totalPages}
          onChange={goToPage}
          label="Opportunity pages"
          className="mt-8"
        />
      </>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="bg-surface-sunken border-border scroll-mt-24 border-y"
    >
      <div className="max-w-content px-page-gutter mx-auto py-12">
        <p className="text-muted text-xs" role="status">
          {status}
        </p>

        {body}
      </div>
    </section>
  );
}
