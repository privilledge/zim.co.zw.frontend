/**
 * STATIC CONTENT FOR THE ABOUT ZIMBABWE PAGE.
 *
 * As in `homeContent.ts`, this is the copy from the approved design, shaped
 * the way the corresponding Spring Boot endpoint is expected to respond. It is
 * NOT a data layer and nothing here should be treated as verified information.
 *
 * The facts, provinces and prose that used to sit here now come from the API
 * (`GET /about`, typed in `aboutResponse.ts`). What is left is the page's own
 * framing: headings, photos, links, and which facts lead.
 */

export const aboutIntro = {
  kicker: 'About the country',
  title: 'About Zimbabwe',
  /** Shown behind the hero, and in place of the video until it loads or if it cannot. */
  photo: 'harare-skyline-sunset',
  /**
   * A background video for the hero, served from `public/`, e.g.
   * '/videos/about-hero.mp4'. Null until a clip is supplied: the photo is
   * shown instead. Keep it short, silent and under a few megabytes.
   */
  video: null as string | null,
} as const;

/* ------------------------------------------------------------------------
 * Quick facts
 * ---------------------------------------------------------------------- */

/**
 * Which facts lead, across the bottom of the hero, and in what order. "provinces" is
 * counted from the province list rather than read from a fact. Every other
 * fact the API sends follows in the Quick facts section, in the API's order, so a
 * fact the backend starts sending later appears without a change here.
 */
export const headlineFactKeys: readonly string[] = [
  'capital',
  'population',
  'area',
  'provinces',
  'officialLanguages',
];

/* ------------------------------------------------------------------------
 * Culture & heritage
 * ---------------------------------------------------------------------- */

/** The framing around the culture text. The text itself comes from the API. */
export const culture = {
  kicker: 'Culture & heritage',
  title: 'A nation of many peoples',
  /** The API section shown beside the photo; the rest follow as cards. */
  leadSectionKey: 'culture',
  sceneLabel: 'Great Zimbabwe',
  photo: 'great-zimbabwe',
} as const;

/* ------------------------------------------------------------------------
 * Where to go next
 * ---------------------------------------------------------------------- */

export type AboutLinkIconKey = 'mountain' | 'directory';

export interface AboutLink {
  iconKey: AboutLinkIconKey;
  title: string;
  description: string;
  actionLabel: string;
  path: string;
}

export const aboutLinks: readonly AboutLink[] = [
  {
    iconKey: 'mountain',
    title: 'Explore Zimbabwe',
    description:
      'Victoria Falls, Great Zimbabwe, Hwange, Matobo and the Eastern Highlands \u2014 places to plan a visit around.',
    actionLabel: 'Go to Explore',
    path: '/explore',
  },
  {
    iconKey: 'directory',
    title: 'Directories',
    description:
      'Look up government departments, companies, universities, hospitals, NGOs and banks by name.',
    actionLabel: 'Go to Directories',
    path: '/directory',
  },
];
