import { ExternalLinkIcon } from '@/components/icons';
import { PendingValue } from '@/components/ui/PendingValue';
import type { JobDetail } from '@/features/jobs/jobResponse';
import { formatDate } from '@/lib/dates';

const cardClassName = 'border-border bg-surface rounded-card border p-5';

/**
 * The right-hand column of a job page: how to apply, the facts at a glance,
 * and where the listing came from.
 *
 * The platform does not take applications (docs/scope.md section 18). When the
 * advert links to the employer's own application page, that is the main
 * action; when it does not, applicants follow the instructions in the advert,
 * usually an email or postal address, and the original listing is offered as
 * the fallback.
 */
export function JobSidebar({ job }: { job: JobDetail }) {
  const deadline = job.deadline ? formatDate(job.deadline) : null;
  const posted = job.postedOn ? formatDate(job.postedOn) : null;
  const lastVerified = formatDate(job.lastVerified);
  const added = formatDate(job.dateAdded);

  const facts = [
    { label: 'Organisation', value: job.organisation },
    { label: 'Category', value: job.category },
    { label: 'Location', value: job.location },
    { label: 'Job type', value: job.jobType },
    { label: 'Salary', value: job.salary },
    { label: 'Posted', value: posted },
  ];

  return (
    <aside className="space-y-4">
      <div className={cardClassName}>
        <h2 className="font-serif font-bold">How to apply</h2>

        <p className="mt-3 text-xs">
          {deadline ? (
            <span
              className={[
                'rounded-pill inline-block px-2.5 py-1 text-[0.6875rem] font-semibold',
                job.closingSoon
                  ? 'bg-review-soft text-review'
                  : 'bg-surface-sunken text-muted',
              ].join(' ')}
            >
              Deadline: {deadline}
            </span>
          ) : (
            <span className="text-muted flex items-center gap-1.5 font-semibold">
              Deadline: <PendingValue label="deadline" />
            </span>
          )}
        </p>

        {job.applicationUrl ? (
          <>
            <a
              href={job.applicationUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="bg-primary hover:bg-primary-hover rounded-control mt-4 flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Apply on the employer&apos;s site
              <ExternalLinkIcon className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <p className="text-muted mt-3 text-xs leading-relaxed">
              Applications are made with the employer, not on zim.co.zw.
            </p>
          </>
        ) : (
          <p className="text-muted mt-4 text-xs leading-relaxed">
            Follow the application instructions in the advert. Applications are made with
            the employer, not on zim.co.zw.
          </p>
        )}

        <a
          href={job.sourceUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="text-primary mt-4 inline-flex items-center gap-1.5 text-xs font-medium"
        >
          View the original listing on {job.source}
          <ExternalLinkIcon className="size-3" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>

      <div className={cardClassName}>
        <h2 className="font-serif font-bold">Job details</h2>

        <dl className="mt-4 space-y-2.5">
          {facts.map((fact) => (
            <div key={fact.label} className="flex items-start justify-between gap-4">
              <dt className="text-muted text-xs">{fact.label}</dt>
              <dd className="text-right text-xs font-medium">
                {fact.value ?? <PendingValue label={fact.label.toLowerCase()} />}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={cardClassName}>
        <h2 className="font-serif font-bold">Source</h2>

        <dl className="mt-4 space-y-2.5">
          <div className="flex items-start justify-between gap-4">
            <dt className="text-muted text-xs">Listed by</dt>
            <dd className="text-right text-xs font-medium">{job.source}</dd>
          </div>
          {added && (
            <div className="flex items-start justify-between gap-4">
              <dt className="text-muted text-xs">Added</dt>
              <dd className="text-right text-xs font-medium">{added}</dd>
            </div>
          )}
          {lastVerified && (
            <div className="flex items-start justify-between gap-4">
              <dt className="text-muted text-xs">Last checked</dt>
              <dd className="text-right text-xs font-medium">{lastVerified}</dd>
            </div>
          )}
        </dl>

        <p className="text-muted mt-4 text-xs leading-relaxed">
          Copied from the source listing. If something here has changed, the original
          listing is the one to trust.
        </p>
      </div>
    </aside>
  );
}
