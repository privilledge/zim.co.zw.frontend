import { headlineFactKeys } from '@/features/about/aboutContent';
import type { AboutResponse, CountryFact } from '@/features/about/aboutResponse';

/**
 * Splits the API's facts into the headline few, shown across the bottom of the
 * hero, and the rest, shown in the Quick facts section. Every fact appears
 * once. "provinces" is counted from the province list rather than read from a
 * fact.
 */
export function splitFacts(about: AboutResponse): {
  headline: CountryFact[];
  others: CountryFact[];
} {
  const headline = headlineFactKeys.flatMap((key): CountryFact[] => {
    if (key === 'provinces') {
      return about.provinces.length > 0
        ? [
            {
              key,
              label: 'Provinces',
              value: String(about.provinces.length),
              detail: null,
            },
          ]
        : [];
    }
    const fact = about.facts.find((candidate) => candidate.key === key);
    return fact ? [fact] : [];
  });

  const shown = new Set(headline.map((fact) => fact.key));
  return { headline, others: about.facts.filter((fact) => !shown.has(fact.key)) };
}
