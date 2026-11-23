import { BuildingIcon, CalendarIcon, MapPinIcon } from '@/components/icons';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PendingValue } from '@/components/ui/PendingValue';
import { opportunityTypeIcons } from '@/features/jobs/iconMaps';
import { jobKicker } from '@/features/jobs/jobLabels';
import type { JobDetail } from '@/features/jobs/jobResponse';
import { formatDate } from '@/lib/dates';

/**
 * The top of a job page: where it sits, what the job is, who is hiring and
 * where, and where the listing came from.
 *
 * It follows the service detail page's opening, without the verification
 * badge: job listings are not individually reviewed (docs/scope.md section 5).
 */
export function JobHeader({ job }: { job: JobDetail }) {
  const TypeIcon = opportunityTypeIcons[job.type];
  const posted = job.postedOn ? formatDate(job.postedOn) : null;

  return (
    <section className="max-w-content px-page-gutter mx-auto pt-6 pb-8">
      <Breadcrumb
        crumbs={[{ label: 'Jobs & Opportunities', to: '/jobs' }, { label: job.title }]}
      />

      <p className="text-kicker text-muted mt-6 flex items-center gap-1.5 font-semibold uppercase">
        <TypeIcon className="size-3.5 shrink-0" />
        {jobKicker(job)}
      </p>

      <h1 className="text-page-title mt-3 max-w-4xl font-serif font-bold">{job.title}</h1>

      <div className="text-muted mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <span className="flex items-center gap-1.5">
          <BuildingIcon className="size-4 shrink-0" />
          {job.organisation ?? <PendingValue label="organisation" />}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPinIcon className="size-4 shrink-0" />
          {job.location ?? <PendingValue label="location" />}
        </span>
      </div>

      <div className="text-muted mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
        <span>Source: {job.source}</span>
        {posted && (
          <span className="flex items-center gap-1.5">
            <CalendarIcon className="size-3.5" />
            Posted: {posted}
          </span>
        )}
      </div>
    </section>
  );
}
