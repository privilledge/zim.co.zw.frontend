import { Link } from 'react-router';

import { ArrowRightIcon, BuildingIcon, MapPinIcon } from '@/components/icons';
import { PendingValue } from '@/components/ui/PendingValue';
import type { Job } from '@/features/jobs/jobResponse';
import { opportunityTypeIcons } from '@/features/jobs/iconMaps';
import { jobKicker } from '@/features/jobs/jobLabels';
import { formatDate } from '@/lib/dates';

interface OpportunityCardProps {
  job: Job;
}

/**
 * One listing, laid out as the approved card: kicker, title, organisation,
 * location, summary, then the deadline and the way to apply.
 *
 * The whole card opens the job's own page, which holds the full advert and the
 * way to apply with the employer. Where the source left a field out, the
 * card shows the gap rather than a guess. Each card also carries its source
 * and the date the source says it was posted, because a listing collected
 * automatically is only as good as where it came from. Jobs carry no verification badge: a listing is
 * live until its deadline, and the source is the authority on it.
 *
 * The title is held to two lines and the summary to five, so cards in a row
 * stay close in height. The full text is still in the markup for screen
 * readers, and the title shows in full on hover.
 */
export function OpportunityCard({ job }: OpportunityCardProps) {
  const TypeIcon = opportunityTypeIcons[job.type];
  const deadline = job.deadline ? formatDate(job.deadline) : null;
  const posted = job.postedOn ? formatDate(job.postedOn) : null;

  return (
    <Link
      to={`/jobs/${job.id}`}
      className="border-border bg-surface rounded-card hover:border-border-strong hover:shadow-raised group flex h-full flex-col border p-5 transition-all"
    >
      <p className="text-kicker text-muted flex items-center gap-1.5 font-semibold uppercase">
        <TypeIcon className="size-3.5 shrink-0" />
        {jobKicker(job)}
      </p>

      <h3 className="mt-3 line-clamp-2 font-semibold" title={job.title}>
        {job.title}
      </h3>

      <p className="text-muted mt-3 flex items-start gap-1.5 text-xs">
        <BuildingIcon className="mt-px size-3.5 shrink-0" />
        {job.organisation ?? <PendingValue label="organisation" />}
      </p>
      <p className="text-muted mt-1.5 flex items-center gap-1.5 text-xs">
        <MapPinIcon className="size-3.5 shrink-0" />
        {job.location ?? <PendingValue label="location" />}
      </p>

      {job.description && (
        <p className="text-muted mt-3 line-clamp-5 text-xs leading-relaxed">
          {job.description}
        </p>
      )}

      <div className="mt-auto pt-4">
        <p className="text-muted text-[0.6875rem]">
          {job.source}
          {posted && <> · posted {posted}</>}
        </p>

        <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          {deadline ? (
            <span
              className={[
                'rounded-pill px-2.5 py-1 text-[0.6875rem] font-semibold',
                job.closingSoon
                  ? 'bg-review-soft text-review'
                  : 'bg-surface-sunken text-muted',
              ].join(' ')}
            >
              Deadline: {deadline}
            </span>
          ) : (
            <span className="text-muted flex items-center gap-1.5 text-[0.6875rem] font-semibold">
              Deadline: <PendingValue label="deadline" />
            </span>
          )}

          <span className="text-primary flex items-center gap-1.5 text-xs font-medium">
            View &amp; apply
            <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
