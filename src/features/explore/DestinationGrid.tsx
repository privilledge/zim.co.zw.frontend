import { Link } from 'react-router';

import { MapPinIcon } from '@/components/icons';
import { DestinationImage } from '@/features/explore/DestinationImage';
import type { Destination } from '@/features/explore/exploreResponse';

interface DestinationGridProps {
  destinations: readonly Destination[];
  /** Give the first card four times the area of the others, as in the design. */
  mosaic?: boolean;
  /** Dim the grid while the next page or filter loads behind it. */
  stale?: boolean;
}

/**
 * Destination cards, each opening the destination's page. Shared by the
 * Explore page's featured nine and the full destinations list, so a card looks
 * the same wherever it appears.
 */
export function DestinationGrid({
  destinations,
  mosaic = false,
  stale = false,
}: DestinationGridProps) {
  return (
    <ul
      className={`mt-8 grid gap-4 transition-opacity sm:grid-cols-2 lg:grid-cols-3 ${
        mosaic ? 'lg:grid-flow-row-dense lg:auto-rows-[11rem]' : ''
      } ${stale ? 'opacity-60' : ''}`}
      aria-busy={stale}
    >
      {destinations.map((destination, index) => {
        const lead = mosaic && index === 0;

        return (
          <li
            key={destination.slug}
            className={lead ? 'lg:col-span-2 lg:row-span-2' : undefined}
          >
            <Link
              to={`/explore/${destination.slug}`}
              className="group rounded-card relative flex h-56 flex-col justify-end overflow-hidden p-5 lg:h-full lg:min-h-56"
            >
              <DestinationImage
                slug={destination.slug}
                src={destination.imageUrl}
                priority={index === 0}
                sizes={
                  lead
                    ? '(min-width: 1024px) 66vw, 100vw'
                    : '(min-width: 1024px) 33vw, 100vw'
                }
                className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="from-sand-700/95 via-sand-700/35 absolute inset-0 bg-gradient-to-t to-transparent" />

              <div className="relative">
                <h3 className="font-serif text-lg font-bold text-white">
                  {destination.name}
                </h3>
                {destination.region && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-white/85">
                    <MapPinIcon className="size-3.5 shrink-0" />
                    {destination.region}
                  </p>
                )}
                {lead && destination.intro[0] && (
                  <p className="mt-2 line-clamp-2 max-w-md text-xs leading-relaxed text-white/80">
                    {destination.intro[0]}
                  </p>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Six grey blocks in the grid's shape, while the first page loads. */
export function DestinationGridSkeleton() {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
      {Array.from({ length: 6 }, (_, index) => (
        <li
          key={index}
          className="bg-border rounded-card h-56 animate-pulse motion-reduce:animate-none"
        />
      ))}
    </ul>
  );
}
