import { Link, useParams } from 'react-router';

import { JobAdvert } from '@/features/jobs/JobAdvert';
import { JobHeader } from '@/features/jobs/JobHeader';
import { JobSidebar } from '@/features/jobs/JobSidebar';
import { useJob } from '@/features/jobs/useJobs';
import { NotFoundPage } from '@/pages/NotFoundPage';

const messageClassName = 'max-w-content px-page-gutter mx-auto py-20';

/**
 * A single job, in full, without leaving the site.
 *
 * The left column is the advert; the right is how to apply and where the
 * listing came from. An id that is not a number is not a job, so it gets the
 * not-found page without a request. A job the server does not know, which
 * usually means it has closed, gets a message saying so and a way back to the
 * list.
 */
export function JobDetailPage() {
  const { id } = useParams();
  const jobId = id && /^\d+$/.test(id) ? Number(id) : null;
  const { data: job, error, isPending, isError, refetch } = useJob(jobId);

  if (jobId === null) return <NotFoundPage />;

  if (isPending) {
    return (
      <div className={messageClassName} aria-busy>
        <p className="text-muted text-sm" role="status">
          Loading job...
        </p>
      </div>
    );
  }

  if (isError) {
    if (error.status === 404) {
      return (
        <section className={messageClassName}>
          <h1 className="text-section font-serif font-bold">
            This job is no longer listed
          </h1>
          <p className="text-muted mt-2 text-sm">
            It may have closed, or the link may be wrong.{' '}
            <Link to="/jobs" className="text-primary underline">
              See open jobs
            </Link>
          </p>
        </section>
      );
    }

    return (
      <section className={messageClassName} role="alert">
        <h1 className="text-section font-serif font-bold">We could not load this job</h1>
        <p className="text-muted mt-2 text-sm">{error.message}</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="text-primary hover:text-primary-hover mt-3 text-sm font-medium underline underline-offset-4"
        >
          Try again
        </button>
      </section>
    );
  }

  return (
    <>
      <JobHeader job={job} />

      <section className="border-border border-t">
        <div className="max-w-content px-page-gutter mx-auto grid gap-10 py-12 lg:grid-cols-[1fr_20rem] lg:gap-12">
          <JobAdvert job={job} />
          <JobSidebar job={job} />
        </div>
      </section>
    </>
  );
}
