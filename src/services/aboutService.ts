import type { AboutResponse } from '@/features/about/aboutResponse';
import { apiClient } from '@/services/apiClient';

/**
 * The About Zimbabwe reference content, read from the Wikipedia article on
 * Zimbabwe by the backend. Until the backend has read it once, this is a 503
 * with a message saying so.
 */
export async function fetchAbout(): Promise<AboutResponse> {
  const response = await apiClient.get<AboutResponse>('/about');
  return response.data;
}
