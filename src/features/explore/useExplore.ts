import { keepPreviousData, useQuery } from '@tanstack/react-query';

import type {
  Destination,
  PageResponse,
  TourismProvince,
  TravelGuide,
} from '@/features/explore/exploreResponse';
import type { ApiError } from '@/services/apiClient';
import type { DestinationSearchParams } from '@/services/exploreService';
import {
  fetchDestination,
  fetchDestinationRegions,
  fetchDestinations,
  fetchTourismProvinces,
  fetchTravelGuide,
} from '@/services/exploreService';

/**
 * The backend re-reads the tourism site on a schedule, not on every visit, so
 * this content is kept fresh for an hour rather than the default minute.
 */
const STALE_MS = 60 * 60 * 1000;

export const exploreKeys = {
  all: ['explore'] as const,
  destinations: (params: DestinationSearchParams) =>
    [...exploreKeys.all, 'destinations', params] as const,
  regions: () => [...exploreKeys.all, 'regions'] as const,
  destination: (slug: string) => [...exploreKeys.all, 'destination', slug] as const,
  provinces: () => [...exploreKeys.all, 'provinces'] as const,
  guide: () => [...exploreKeys.all, 'guide'] as const,
};

export function useDestinations(params: DestinationSearchParams) {
  return useQuery<PageResponse<Destination>, ApiError>({
    queryKey: exploreKeys.destinations(params),
    queryFn: () => fetchDestinations(params),
    placeholderData: keepPreviousData,
    staleTime: STALE_MS,
  });
}

export function useDestinationRegions() {
  return useQuery<string[], ApiError>({
    queryKey: exploreKeys.regions(),
    queryFn: fetchDestinationRegions,
    staleTime: STALE_MS,
  });
}

export function useDestination(slug: string) {
  return useQuery<Destination, ApiError>({
    queryKey: exploreKeys.destination(slug),
    queryFn: () => fetchDestination(slug),
    staleTime: STALE_MS,
  });
}

export function useTourismProvinces() {
  return useQuery<TourismProvince[], ApiError>({
    queryKey: exploreKeys.provinces(),
    queryFn: fetchTourismProvinces,
    staleTime: STALE_MS,
  });
}

export function useTravelGuide() {
  return useQuery<TravelGuide, ApiError>({
    queryKey: exploreKeys.guide(),
    queryFn: fetchTravelGuide,
    staleTime: STALE_MS,
  });
}
