import type { PageResponse } from '@/features/jobs/jobResponse';
import type { VerificationStatus } from '@/types/verification';

/**
 * The shapes of the `/explore` endpoints, mirrored from `ExploreResponses` on
 * the Spring Boot side. Prose arrives as arrays of paragraphs.
 *
 * The text and images are the Zimbabwe Tourism Authority's, used with their
 * permission (docs/scope.md section 9). Every view that shows them credits
 * the Authority and links back to the source page.
 */

export type { PageResponse };

/** The provenance every record carries. */
export interface ExploreRecord {
  source: string;
  sourceUrl: string;
  dateAdded: string;
  lastUpdated: string;
  lastVerified: string;
  verificationStatus: VerificationStatus;
}

export interface Attraction {
  name: string;
  description: string[];
}

/** `GET /explore/destinations` items and `GET /explore/destinations/{slug}`. */
export interface Destination extends ExploreRecord {
  slug: string;
  name: string;
  /** What the region filter matches on, e.g. "Matabeleland North". */
  region: string | null;
  /** The region as the source writes it, which may carry a tagline. */
  regionLabel: string | null;
  intro: string[];
  attractions: Attraction[];
  /** Hosted by the source. */
  imageUrl: string | null;
  imageAlt: string | null;
}

export interface ActivityGroup {
  name: string;
  items: string[];
}

/** `GET /explore/provinces`: the tourism provinces with their activities. */
export interface TourismProvince extends ExploreRecord {
  slug: string;
  name: string;
  tagline: string | null;
  intro: string[];
  activityGroups: ActivityGroup[];
}

export interface GuideFact {
  key: string;
  label: string;
  value: string;
}

export interface GuideSection {
  key: string;
  title: string;
  paragraphs: string[];
}

export interface Faq {
  category: string | null;
  question: string;
  answer: string;
}

/** `GET /explore/travel-guide`: fast facts, background, highlights and the FAQ. */
export interface TravelGuide extends ExploreRecord {
  facts: GuideFact[];
  sections: GuideSection[];
  highlights: GuideSection[];
  faqs: Faq[];
}
