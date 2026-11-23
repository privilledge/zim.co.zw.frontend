import type {
  Job,
  JobDetail,
  JobSearchParams,
  PageResponse,
} from '@/features/jobs/jobResponse';
import { apiClient } from '@/services/apiClient';

/**
 * Job listings. They are collected from public job boards (see
 * `docs/scope.md` section 5), so every record names its source and links back
 * to the original listing, where applications are made.
 */

export async function fetchJobs(params: JobSearchParams): Promise<PageResponse<Job>> {
  const response = await apiClient.get<PageResponse<Job>>('/jobs', { params });
  return response.data;
}

/** Towns that currently have open jobs, sorted, for the location dropdown. */
export async function fetchJobLocations(): Promise<string[]> {
  const response = await apiClient.get<string[]>('/jobs/locations');
  return response.data;
}

/** Categories that currently have open jobs, sorted, for the category chips. */
export async function fetchJobCategories(): Promise<string[]> {
  const response = await apiClient.get<string[]>('/jobs/categories');
  return response.data;
}

/**
 * One job with its full advert. A closed or unknown job is a 404.
 *
 * A server older than the detail endpoint answers with the list shape, without
 * `sections` or `applicationUrl`. Filling those in here means a backend that
 * lags the frontend shows the summary-only view instead of crashing the page.
 */
export async function fetchJob(id: number): Promise<JobDetail> {
  const response = await apiClient.get<Partial<JobDetail> & Job>(`/jobs/${id}`);
  const { sections, applicationUrl, ...job } = response.data;

  return { ...job, sections: sections ?? [], applicationUrl: applicationUrl ?? null };
}
