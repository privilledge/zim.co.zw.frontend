import { splitFacts } from '@/features/about/aboutFacts';
import { useAbout } from '@/features/about/useAbout';

/**
 * The rest of the country's facts, from the article's infobox.
 *
 * The headline figures (capital, population, area and so on) sit across the
 * bottom of the hero, so this section carries everything else: currency,
 * independence, time zone, calling code and the like. Some of these run to a
 * sentence, so each card sets its value in the body face rather than the
 * display serif.
 */
export function QuickFactsSection() {
  const { data } = useAbout();

  if (!data) return null;

  const { others } = splitFacts(data);
  if (others.length === 0) return null;

  return (
    <div className="max-w-content px-page-gutter mx-auto pt-16">
      <p className="text-kicker text-muted font-semibold uppercase">At a glance</p>
      <h2 className="text-section mt-2.5 font-serif font-bold">Quick facts</h2>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((fact) => (
          <div
            key={fact.key}
            className="border-border bg-surface rounded-card border p-5"
          >
            <dt className="text-kicker text-muted font-semibold uppercase">
              {fact.label}
            </dt>
            <dd className="mt-2.5 font-semibold">{fact.value}</dd>
            {fact.detail && <dd className="text-muted mt-1 text-xs">{fact.detail}</dd>}
          </div>
        ))}
      </dl>
    </div>
  );
}
