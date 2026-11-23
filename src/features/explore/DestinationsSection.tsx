import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  DestinationGrid,
  DestinationGridSkeleton,
} from '@/features/explore/DestinationGrid';
import { useDestinations } from '@/features/explore/useExplore';

/** How many destinations the Explore page features. Fills the mosaic exactly. */
const FEATURED = 9;

/**
 * The first nine destinations, in the Zimbabwe Tourism Authority's own order,
 * as a mosaic with the lead card larger. "All destinations" opens the full,
 * filterable list on its own page.
 */
export function DestinationsSection() {
  const { data, error, isPending, isError, refetch } = useDestinations({
    page: 0,
    size: FEATURED,
  });

  return (
    <section className="bg-surface-sunken border-border border-y">
      <div className="max-w-content px-page-gutter mx-auto py-16">
        <SectionHeader
          title="Featured destinations"
          description="Places to visit, from the falls and the wildlife to the stone cities and the highlands."
          action={
            data && data.totalElements > 0
              ? {
                  label: `All ${data.totalElements} destinations`,
                  to: '/explore/destinations',
                }
              : { label: 'All destinations', to: '/explore/destinations' }
          }
        />

        {isPending ? (
          <DestinationGridSkeleton />
        ) : isError ? (
          <div
            className="border-border bg-surface rounded-card text-muted mt-8 border p-10 text-center text-sm"
            role="alert"
          >
            <p className="text-foreground font-medium">
              Destinations could not be loaded.
            </p>
            <p className="mt-1.5">{error.message}</p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="text-primary hover:text-primary-hover mt-3 font-medium underline underline-offset-4"
            >
              Try again
            </button>
          </div>
        ) : data.content.length === 0 ? (
          <p className="border-border bg-surface rounded-card text-muted mt-8 border p-10 text-center text-sm">
            No destinations are listed yet.
          </p>
        ) : (
          <DestinationGrid destinations={data.content} mosaic />
        )}
      </div>
    </section>
  );
}
