import { useState } from 'react';

import { Scene } from '@/components/illustrations/Scene';
import { Photo } from '@/components/media/Photo';
import { destinationPhotos } from '@/features/explore/exploreContent';

interface DestinationImageProps {
  /** The destination's slug, used to look up our own photograph. */
  slug: string;
  /** The Zimbabwe Tourism Authority's image, used when we have none of our own. */
  src: string | null;
  className?: string;
  /** Load straight away, ahead of other images. For the first thing on screen. */
  priority?: boolean;
  /** The `sizes` hint for our own photos. */
  sizes?: string;
}

/**
 * A destination's photograph, in this order of preference:
 *
 * 1. our own photo of the place, from `destinationPhotos`;
 * 2. the Zimbabwe Tourism Authority's image, served from their site;
 * 3. the illustrated landscape the rest of the site uses, if theirs is
 *    missing or fails to load, rather than a broken image.
 *
 * The picture always sits beside or under the destination's name, so it is
 * decorative.
 */
export function DestinationImage({
  slug,
  src,
  className = '',
  priority = false,
  sizes,
}: DestinationImageProps) {
  const [failed, setFailed] = useState(false);
  const ownPhoto = destinationPhotos[slug];

  if (ownPhoto) {
    return (
      <Photo
        photo={ownPhoto}
        decorative
        priority={priority}
        sizes={sizes}
        className={className}
      />
    );
  }

  if (!src || failed) return <Scene variant="range" className={className} />;

  return (
    <img
      src={src}
      alt=""
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
