import type { SceneVariant } from '@/components/illustrations/Scene';
import type { PhotoKey } from '@/components/media/photoLibrary';

/**
 * STATIC CONTENT FOR THE EXPLORE ZIMBABWE PAGE.
 *
 * As in `homeContent.ts`, this is the copy from the approved design, shaped
 * the way the corresponding Spring Boot endpoint is expected to respond. It is
 * NOT a data layer and nothing here should be treated as verified information.
 *
 * The destinations, provinces and travel guide that used to sit here now come
 * from the API (`GET /explore/...`, typed in `exploreResponse.ts`), read from
 * the Zimbabwe Tourism Authority with their permission. What is left is the
 * page's own framing and the pictures we supply.
 */

export const exploreIntro = {
  kicker: 'Destinations · Parks · Cities',
  title: 'Explore Zimbabwe',
  description:
    'From the spray of the Falls to the granite of Matobo - where to go, what is there, and what to know before you travel.',
  searchPlaceholder: 'Search destinations, parks, cities...',
  photo: 'victoria-falls',
} as const;

/* ------------------------------------------------------------------------
 * Province pictures
 * ---------------------------------------------------------------------- */

/**
 * The tourism provinces come from the API without pictures, so each is given
 * one from our own photo library, matched on a word in its name. These are
 * our photos, not the Zimbabwe Tourism Authority's. A province with no match
 * gets the illustrated fallback.
 */
export const provincePictures: readonly {
  match: string;
  photo?: PhotoKey;
  scene: SceneVariant;
}[] = [
  { match: 'bulawayo', photo: 'bulawayo-city', scene: 'city' },
  { match: 'harare', photo: 'harare-cbd', scene: 'city' },
  { match: 'manicaland', photo: 'eastern-highlands', scene: 'range' },
  { match: 'masvingo', photo: 'great-zimbabwe', scene: 'monolith' },
  { match: 'matabeleland north', photo: 'victoria-falls', scene: 'falls' },
  { match: 'matabeleland south', photo: 'matobo-balancing-rocks', scene: 'boulders' },
  { match: 'mashonaland west', photo: 'lake-kariba', scene: 'lake' },
  { match: 'midlands', scene: 'acacia' },
  { match: 'mashonaland', scene: 'acacia' },
];

/* ------------------------------------------------------------------------
 * Destination pictures
 * ---------------------------------------------------------------------- */

/**
 * Destinations we have our own photograph of, keyed by the API's slug. These
 * are used in place of the Zimbabwe Tourism Authority's image; any destination
 * not listed here shows the Authority's. A photo is only listed where it shows
 * that exact place, so Nyanga keeps the Authority's picture rather than our
 * general Eastern Highlands one.
 */
export const destinationPhotos: Readonly<Record<string, PhotoKey>> = {
  'victoria-falls': 'victoria-falls',
  'great-zimbabwe': 'great-zimbabwe',
  hwange: 'hwange-elephants',
  kariba: 'lake-kariba',
  matobo: 'matobo-balancing-rocks',
  'eastern-highlands': 'eastern-highlands',
  harare: 'harare-skyline-sunset',
  bulawayo: 'bulawayo-city',
};
