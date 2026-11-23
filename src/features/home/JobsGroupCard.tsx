import type {
  LiveOpportunityGroup,
  OpportunityListing,
} from '@/features/home/homeContent';
import { OpportunityGroupCard } from '@/features/home/OpportunityGroupCard';
import type { Job } from '@/features/jobs/jobResponse';
import { useJobs } from '@/features/jobs/useJobs';
import { formatDayMonth } from '@/lib/dates';

/** How many of the nearest deadlines the card lists. */
const LISTED = 2;

function toListing(job: Job): OpportunityListing {
  const closes = job.deadline ? formatDayMonth(job.deadline) : null;

  return {
    title: job.title,
    location: job.location,
    closingLabel: closes ? `Closes ${closes}` : null,
    path: `/jobs/${job.id}`,
  };
}

/**
 * The Jobs & Vacancies card, filled from the jobs API.
 *
 * One request answers both questions: with `closingSoon`, the page's
 * `totalElements` is how many jobs close in the next seven days, and its first
 * two entries, soonest first, are the ones to list. In a week with nothing
 * closing, the card lists the next jobs to close instead, and the badge is
 * left off rather than reading "0 closing this week".
 */
export function JobsGroupCard({ group }: { group: LiveOpportunityGroup }) {
  const closingSoon = useJobs({ closingSoon: true, sort: 'soonest', size: LISTED });
  const noneThisWeek = closingSoon.data?.totalElements === 0;
  const nextToClose = useJobs(
    { sort: 'soonest', size: LISTED },
    { enabled: noneThisWeek },
  );

  const source = noneThisWeek ? nextToClose : closingSoon;

  let message: string | undefined;
  if (source.isPending) message = 'Loading current vacancies...';
  else if (source.isError) message = 'Current vacancies could not be loaded.';
  else if (source.data.content.length === 0)
    message = 'There are no open vacancies listed right now.';

  return (
    <OpportunityGroupCard
      group={group}
      closingThisWeek={closingSoon.data?.totalElements ?? null}
      listings={source.data?.content.map(toListing) ?? []}
      message={message}
    />
  );
}
