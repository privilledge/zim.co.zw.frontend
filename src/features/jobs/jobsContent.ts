/**
 * STATIC CONTENT FOR THE JOBS & OPPORTUNITIES PAGE.
 *
 * As in `homeContent.ts`, this is the copy from the approved design, shaped
 * the way the corresponding Spring Boot endpoint is expected to respond. It is
 * NOT a data layer and nothing here should be treated as verified information.
 *
 * The opportunity listings themselves are no longer here: they come from the
 * jobs API (`services/jobService.ts`, typed in `jobResponse.ts`).
 */

/* ------------------------------------------------------------------------
 * Page header
 * ---------------------------------------------------------------------- */

export const jobsIntro = {
  kicker: 'Careers, internships & scholarships',
  title: 'Jobs & Opportunities',
  description:
    'Vacancies, internships, scholarships, fellowships and short courses from government, employers and institutions across Zimbabwe, organised so you never miss a closing date.',
  /** Background photo for the page's opening band. */
  photo: 'office-colleagues',
} as const;

export type OpportunityType =
  'job' | 'internship' | 'scholarship' | 'fellowship' | 'training';

/** The type chips. Only `job` has a feed so far. */
export const opportunityTypes: readonly { value: OpportunityType; label: string }[] = [
  { value: 'job', label: 'Job' },
  { value: 'internship', label: 'Internship' },
  { value: 'scholarship', label: 'Scholarship' },
  { value: 'fellowship', label: 'Fellowship' },
  { value: 'training', label: 'Training/Course' },
];

/* ------------------------------------------------------------------------
 * Looking in a different direction?
 * ---------------------------------------------------------------------- */

export type CrossLinkIconKey = 'shield' | 'graduation' | 'health' | 'landmark';

export interface JobsCrossLink {
  iconKey: CrossLinkIconKey;
  title: string;
  description: string;
  path: string;
}

export const jobsCrossLinks: readonly JobsCrossLink[] = [
  {
    iconKey: 'shield',
    title: 'Government & Services',
    description: 'Documents, permits, tax',
    path: '/government',
  },
  {
    iconKey: 'graduation',
    title: 'Education',
    description: 'Universities & colleges',
    path: '/education',
  },
  {
    iconKey: 'health',
    title: 'Health',
    description: 'Hospitals & clinics',
    path: '/health',
  },
  {
    iconKey: 'landmark',
    title: 'Business & Money',
    description: 'Banking, tax, registration',
    path: '/business',
  },
];
