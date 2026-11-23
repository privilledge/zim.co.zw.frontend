import { keepPreviousData, useQuery } from '@tanstack/react-query';

import type {
  Job,
  JobDetail,
  JobSearchParams,
  PageResponse,
} from '@/features/jobs/jobResponse';
import type { ApiError } from '@/services/apiClient';
import {
  fetchJob,
  fetchJobCategories,
  fetchJobLocations,
  fetchJobs,
} from '@/services/jobService';

/** Query keys in one place, so invalidation can never miss a variant. */
export const jobKeys = {
  all: ['jobs'] as const,
  list: (params: JobSearchParams) => [...jobKeys.all, 'list', params] as const,
  locations: () => [...jobKeys.all, 'locations'] as const,
  categories: () => [...jobKeys.all, 'categories'] as const,
  detail: (id: number) => [...jobKeys.all, 'detail', id] as const,
};

interface UseJobsOptions {
  /** Set false to skip the request, e.g. when a filter rules every job out. */
  enabled?: boolean;
}

/**
 * One page of jobs for the given filters.
 *
 * The previous page stays on screen while the next one loads, so paging and
 * filtering do not flash an empty list; `isPlaceholderData` says when that is
 * happening.
 */
export function useJobs(
  params: JobSearchParams,
  { enabled = true }: UseJobsOptions = {},
) {
  return useQuery<PageResponse<Job>, ApiError>({
    queryKey: jobKeys.list(params),
    queryFn: () => fetchJobs(params),
    placeholderData: keepPreviousData,
    enabled,
  });
}

export function useJobLocations() {
  return useQuery<string[], ApiError>({
    queryKey: jobKeys.locations(),
    queryFn: fetchJobLocations,
  });
}

export function useJobCategories() {
  return useQuery<string[], ApiError>({
    queryKey: jobKeys.categories(),
    queryFn: fetchJobCategories,
  });
}

/** One job in full. Pass null for an id that is not a number, and nothing is requested. */
export function useJob(id: number | null) {
  return useQuery<JobDetail, ApiError>({
    queryKey: jobKeys.detail(id ?? -1),
    queryFn: () => fetchJob(id as number),
    enabled: id !== null,
  });
}
