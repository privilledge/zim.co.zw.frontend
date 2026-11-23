import { Link, useParams } from 'react-router';

import { MapPinIcon } from '@/components/icons';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { DestinationImage } from '@/features/explore/DestinationImage';
import { TourismCredit } from '@/features/explore/TourismCredit';
import { useDestination } from '@/features/explore/useExplore';
import { NotFoundPage } from '@/pages/NotFoundPage';

const messageClassName = 'max-w-content px-page-gutter mx-auto py-20';

/**
 * One destination in full: its photograph, where it is, the introduction, and
 * each attraction with its description, all from the Zimbabwe Tourism
 * Authority and credited to them.
 *
 * An unknown or withdrawn destination is a 404 from the API and reads as
 * "no longer listed", with a way back, rather than an empty frame.
 */
export function DestinationPage() {
  const { slug = '' } = useParams();
  const { data, error, isPending, isError, refetch } = useDestination(slug);

  if (!slug) return <NotFoundPage />;

  if (isPending) {
    return (
      <section className={messageClassName} aria-busy>
        <p className="text-muted text-sm" role="status">
          Loading destination...
        </p>
      </section>
    );
  }

  if (isError) {
    if (error.status === 404) {
      return (
        <section className={messageClassName}>
          <h1 className="text-section font-serif font-bold">
            This destination is not listed
          </h1>
          <p className="text-muted mt-2 text-sm">
            It may have been removed, or the link may be wrong.{' '}
            <Link to="/explore" className="text-primary underline">
              See all destinations
            </Link>
          </p>
        </section>
      );
    }

    return (
      <section className={messageClassName} role="alert">
        <h1 className="text-section font-serif font-bold">
          We could not load this destination
        </h1>
        <p className="text-muted mt-2 text-sm">{error.message}</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="text-primary hover:text-primary-hover mt-3 text-sm font-medium underline underline-offset-4"
        >
          Try again
        </button>
      </section>
    );
  }

  return (
    <>
      <section className="max-w-content px-page-gutter mx-auto pt-6 pb-10">
        <Breadcrumb
          crumbs={[
            { label: 'Explore Zimbabwe', to: '/explore' },
            { label: 'All destinations', to: '/explore/destinations' },
            { label: data.name },
          ]}
        />

        <div className="rounded-card relative mt-6 flex min-h-72 flex-col justify-end overflow-hidden p-8 lg:min-h-96 lg:p-10">
          <DestinationImage
            slug={data.slug}
            src={data.imageUrl}
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="absolute inset-0 size-full"
          />
          <div className="from-sand-700/95 via-sand-700/40 absolute inset-0 bg-gradient-to-t to-transparent" />

          <div className="relative">
            <h1 className="text-page-title font-serif font-bold text-white">
              {data.name}
            </h1>
            {data.regionLabel && (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-white/85">
                <MapPinIcon className="size-4 shrink-0" />
                {data.regionLabel}
              </p>
            )}
          </div>
        </div>

        {data.intro.length > 0 && (
          <div className="mt-8 max-w-3xl space-y-4">
            {data.intro.map((paragraph, index) => (
              <p key={index} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </section>

      {data.attractions.length > 0 && (
        <section className="bg-surface-sunken border-border border-y">
          <div className="max-w-content px-page-gutter mx-auto py-14">
            <h2 className="text-section font-serif font-bold">Things to see and do</h2>

            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {data.attractions.map((attraction) => (
                <li
                  key={attraction.name}
                  className="border-border bg-surface rounded-card border p-6"
                >
                  <h3 className="font-serif text-lg font-bold">{attraction.name}</h3>
                  <div className="text-muted mt-3 space-y-3 text-sm leading-relaxed">
                    {attraction.description.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="max-w-content px-page-gutter mx-auto py-10">
        <TourismCredit
          record={data}
          linkLabel="View this destination on their site"
          className="border-border bg-surface rounded-card border p-4"
        />
      </section>
    </>
  );
}
