import type { VerificationStatus } from '@/types/verification';

/**
 * The shape of `GET /about`, mirrored from `AboutResponse` on the Spring Boot
 * side. Prose arrives as arrays of paragraphs, already free of footnote
 * markers.
 *
 * The text is Wikipedia's, reused under `licence`. Showing it means crediting
 * the article and linking the licence: that is a condition of reuse, not a
 * courtesy.
 */

export interface CountryFact {
  /** Stable key, e.g. "capital", "population", "currency". */
  key: string;
  label: string;
  value: string;
  /** Extra context from the source, e.g. "February 2026 estimate". */
  detail: string | null;
}

export interface CountryProvince {
  name: string;
  capital: string | null;
}

export interface CountrySection {
  /** e.g. "culture", "arts", "national-symbols". */
  key: string;
  title: string;
  paragraphs: string[];
}

export interface AboutResponse {
  title: string | null;
  summary: string[];
  facts: CountryFact[];
  provinces: CountryProvince[];
  sections: CountrySection[];
  source: string;
  sourceUrl: string;
  /** The exact revision that was read, which stays put when the article is edited. */
  revisionUrl: string | null;
  /** e.g. "CC BY-SA 4.0". */
  licence: string | null;
  licenceUrl: string | null;
  dateAdded: string;
  lastUpdated: string;
  lastVerified: string;
  verificationStatus: VerificationStatus;
}
