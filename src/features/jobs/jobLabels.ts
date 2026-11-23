import type { Job } from '@/features/jobs/jobResponse';

/**
 * The kicker over a job's title, in the shape the approved card uses for
 * every opportunity: sector, then type, e.g. "Accounting · Full Time". The
 * card and the job page share it so the two always read the same.
 *
 * Either half can be missing from the source. The sector falls back to "Job",
 * which is always true; the type is simply left off.
 */
export function jobKicker(job: Pick<Job, 'category' | 'jobType'>): string {
  return [job.category ?? 'Job', job.jobType].filter(Boolean).join(' · ');
}
