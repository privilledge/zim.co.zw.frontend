import { useQuery } from '@tanstack/react-query';

import type { AboutResponse } from '@/features/about/aboutResponse';
import type { ApiError } from '@/services/apiClient';
import { fetchAbout } from '@/services/aboutService';

/**
 * The About page's content. It changes when the backend re-reads the article,
 * which is rare, so it is kept fresh for an hour rather than the default
 * minute. Every section calls this; TanStack Query makes it one request.
 */
export function useAbout() {
  return useQuery<AboutResponse, ApiError>({
    queryKey: ['about'],
    queryFn: fetchAbout,
    staleTime: 60 * 60 * 1000,
  });
}
