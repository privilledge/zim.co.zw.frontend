import { Link } from 'react-router';

import { MapPinIcon } from '@/components/icons';
import { useAbout } from '@/features/about/useAbout';

/**
 * The provinces and their capitals, from the article's administrative
 * divisions table.
 *
 * A grid rather than a wrapped row of pills, because the names vary a lot in
 * length and a wrap would leave the block looking ragged. Each one searches
 * the portal for that province.
 */
export function ProvincesSection() {
  const { data } = useAbout();

  if (!data || data.provinces.length === 0) return null;

  return (
    <div className="max-w-content px-page-gutter mx-auto pt-16">
      <h2 className="text-section font-serif font-bold">Provinces</h2>
      <p className="text-muted mt-2 text-sm">
        Zimbabwe is divided into {data.provinces.length} provinces. Each is listed with
        its capital.
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {data.provinces.map((province) => (
          <li key={province.name}>
            <Link
              to={`/search?q=${encodeURIComponent(province.name)}`}
              className="border-border bg-surface rounded-card hover:border-primary group flex h-full items-start gap-2.5 border px-3.5 py-2.5 transition-colors"
            >
              <MapPinIcon className="text-muted group-hover:text-primary mt-0.5 size-3.5 shrink-0 transition-colors" />
              <span className="min-w-0">
                <span className="group-hover:text-primary block text-[0.8125rem] font-medium transition-colors">
                  {province.name}
                </span>
                {province.capital && (
                  <span className="text-muted block text-xs">
                    Capital: {province.capital}
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
