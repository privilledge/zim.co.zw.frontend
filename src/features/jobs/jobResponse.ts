import type { VerificationStatus } from '@/types/verification';

/**
 * The shapes the jobs API responds with, mirrored from `JobResponse` and
 * `PageResponse` on the Spring Boot side. Field names and nullability match
 * the server exactly; formatting for display happens in the components.
 */

export interface Job {
  id: number;
  /** Always 'job' for now; the other opportunity types have no feed yet. */
  type: 'job';
  title: string;
  organisation: string | null;
  /** A short summary only, not the full advert. */
  description: string | null;
  location: string | null;
  /** Free text from the source, e.g. "Full Time", "Contract". */
  jobType: string | null;
  /** Free text from the source, e.g. "TBA", "Negotiable", "US$500". */
  salary: string | null;
  /** The sector the source files the job under, e.g. "Accounting". */
  category: string | null;
  /** ISO date with no time, e.g. "2026-10-13". */
  deadline: string | null;
  /** Deadline within seven days, worked out by the server. */
  closingSoon: boolean;
  /** ISO date with no time, read from the job's own page. */
  postedOn: string | null;
  logoUrl: string | null;
  /** The listing on the source site. Applications happen there, not here. */
  applyUrl: string;
  source: string;
  sourceUrl: string;
  dateAdded: string;
  lastUpdated: string;
  lastVerified: string;
  verificationStatus: VerificationStatus;
}

/** `GET /jobs` sorts by one of these. */
export type JobSort = 'soonest' | 'latest' | 'newest';

/** One page of a list endpoint. `page` is zero based. */
export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

/** The query `GET /jobs` accepts. Absent keys fall back to the server defaults. */
export interface JobSearchParams {
  q?: string | undefined;
  location?: string | undefined;
  /** Exact match on `category`, ignoring case. */
  category?: string | undefined;
  /** Only jobs whose deadline is within seven days, the same rule as `closingSoon`. */
  closingSoon?: boolean | undefined;
  sort?: JobSort | undefined;
  /** Zero based. */
  page?: number | undefined;
  /** 1 to 50. */
  size?: number | undefined;
}

/** One titled block of the full advert, such as "Duties and Responsibilities". */
export interface JobSection {
  title: string;
  /**
   * Plain text, never HTML: paragraphs are separated by a blank line, line
   * breaks are kept, and list items start with "• ".
   */
  body: string;
}

/** `GET /jobs/{id}`: everything on the card, plus the full advert. */
export interface JobDetail extends Job {
  /** Empty until the server has read the job's own page. */
  sections: JobSection[];
  /**
   * The employer's own application page, when the advert links to one. Null
   * when applicants are told to email or post their application instead.
   */
  applicationUrl: string | null;
}
