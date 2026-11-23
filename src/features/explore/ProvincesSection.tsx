import { useState } from 'react';

import { Artwork } from '@/components/media/Artwork';
import { Dialog } from '@/components/ui/Dialog';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { provincePictures } from '@/features/explore/exploreContent';
import type { TourismProvince } from '@/features/explore/exploreResponse';
import { TourismCredit } from '@/features/explore/TourismCredit';
import { useTourismProvinces } from '@/features/explore/useExplore';

function pictureFor(name: string) {
  const lower = name.toLowerCase();
  return (
    provincePictures.find((picture) => lower.includes(picture.match)) ?? {
      photo: undefined,
      scene: 'acacia' as const,
    }
  );
}

/**
 * The tourism provinces, each with its tagline and a short introduction. The
 * card opens a popup with the full introduction and everything there is to
 * do there, grouped as the Zimbabwe Tourism Authority groups it.
 */
export function ProvincesSection() {
  const { data, isPending, isError } = useTourismProvinces();
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  if (isError || (!isPending && data.length === 0)) return null;

  const open = data?.find((province) => province.slug === openSlug) ?? null;

  return (
    <section className="max-w-content px-page-gutter mx-auto py-16">
      <SectionHeader
        title="By province"
        description="What each province is known for, and what there is to do there."
      />

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isPending
          ? Array.from({ length: 6 }, (_, index) => (
              <li
                key={index}
                aria-hidden
                className="bg-border rounded-card h-72 animate-pulse motion-reduce:animate-none"
              />
            ))
          : data.map((province) => (
              <li key={province.slug}>
                <ProvinceCard
                  province={province}
                  onOpen={() => setOpenSlug(province.slug)}
                />
              </li>
            ))}
      </ul>

      {open && (
        <Dialog
          open
          onClose={() => setOpenSlug(null)}
          title={open.name}
          kicker={open.tagline ?? undefined}
          footer={<TourismCredit record={open} />}
        >
          <div className="space-y-4">
            {open.intro.map((paragraph, index) => (
              <p key={index} className="text-sm leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {open.activityGroups.length > 0 && (
            <div className="mt-8">
              <h3 className="font-serif text-lg font-bold">Things to do</h3>
              <div className="mt-4 space-y-5">
                {open.activityGroups.map((group) => (
                  <div key={group.name}>
                    <h4 className="text-sm font-semibold">{group.name}</h4>
                    {group.items.length > 0 && (
                      <ul className="mt-2 space-y-1.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex gap-3 text-sm">
                            <span
                              aria-hidden
                              className="bg-accent rounded-pill mt-2 size-1.5 shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </Dialog>
      )}
    </section>
  );
}

function ProvinceCard({
  province,
  onOpen,
}: {
  province: TourismProvince;
  onOpen: () => void;
}) {
  const picture = pictureFor(province.name);
  const activityCount = province.activityGroups.reduce(
    (total, group) => total + Math.max(group.items.length, 1),
    0,
  );

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="border-border bg-surface rounded-card hover:border-border-strong hover:shadow-raised group flex h-full w-full flex-col overflow-hidden border text-left transition-all"
    >
      <div className="aspect-[16/9] w-full overflow-hidden">
        <Artwork
          photo={picture.photo}
          scene={picture.scene}
          className="size-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-primary font-serif text-lg font-bold">{province.name}</h3>
        {province.tagline && (
          <p className="text-kicker text-muted mt-1 font-semibold uppercase">
            {province.tagline}
          </p>
        )}
        {province.intro[0] && (
          <p className="text-muted mt-3 line-clamp-3 text-sm leading-relaxed">
            {province.intro[0]}
          </p>
        )}
        <span className="text-primary mt-auto pt-4 text-sm font-medium">
          {activityCount > 0 ? `See ${activityCount} things to do` : 'Read more'}
        </span>
      </div>
    </button>
  );
}
