import { Photo } from '@/components/media/Photo';
import { heroPhoto } from '@/features/home/homeContent';

/**
 * The hero's background: one photograph under the same light wash as the
 * photo bands on the other pages, so the dark copy on top keeps its contrast.
 *
 * The photo is decorative, so it is hidden from assistive technology.
 *
 * Render it as the first child of a `relative isolate` container.
 */
export function HeroBackdrop() {
  return (
    <div className="absolute inset-0 -z-10" aria-hidden>
      <Photo
        photo={heroPhoto}
        sizes="100vw"
        decorative
        priority
        className="size-full object-[50%_40%]"
      />

      {/* Even on narrow screens, solid behind the copy on the left and thinning
          to the right on wide ones, then a fade into the page along the bottom. */}
      <div className="bg-background/75 lg:from-background/90 lg:via-background/70 lg:to-background/15 absolute inset-0 lg:bg-transparent lg:bg-gradient-to-r" />
      <div className="to-background absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent" />
    </div>
  );
}
