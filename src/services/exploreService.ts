import type {
  Destination,
  PageResponse,
  TourismProvince,
  TravelGuide,
} from '@/features/explore/exploreResponse';
import { apiClient } from '@/services/apiClient';

/** The Explore content, read from the Zimbabwe Tourism Authority by the backend. */

export interface DestinationSearchParams {
  /** Exact match on `region`, ignoring case. */
  region?: string | undefined;
  /** Zero based. */
  page?: number | undefined;
  /** 1 to 50. */
  size?: number | undefined;
}

export async function fetchDestinations(
  params: DestinationSearchParams,
): Promise<PageResponse<Destination>> {
  const response = await apiClient.get<PageResponse<Destination>>(
    '/explore/destinations',
    { params },
  );
  return response.data;
}

/** Regions that have destinations, sorted, for the region filter. */
export async function fetchDestinationRegions(): Promise<string[]> {
  const response = await apiClient.get<string[]>('/explore/destinations/regions');
  return response.data;
}

/** One destination. An unknown or withdrawn one is a 404. */
export async function fetchDestination(slug: string): Promise<Destination> {
  const response = await apiClient.get<Destination>(
    `/explore/destinations/${encodeURIComponent(slug)}`,
  );
  return response.data;
}

export async function fetchTourismProvinces(): Promise<TourismProvince[]> {
  const response = await apiClient.get<TourismProvince[]>('/explore/provinces');
  return response.data;
}

/** A 503 with a message until the backend has read the guide once. */
export async function fetchTravelGuide(): Promise<TravelGuide> {
  const response = await apiClient.get<TravelGuide>('/explore/travel-guide');
  return response.data;
}
