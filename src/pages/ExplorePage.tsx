import { DestinationsSection } from '@/features/explore/DestinationsSection';
import { ExploreIntro } from '@/features/explore/ExploreIntro';
import { ProvincesSection } from '@/features/explore/ProvincesSection';
import { TravelGuideSection } from '@/features/explore/TravelGuideSection';

/**
 * Explore Zimbabwe composes its sections and nothing else. The region
 * dropdown in the intro scopes the destinations through the `region` search
 * parameter, so no filter state passes through this file.
 *
 * The content comes from the Zimbabwe Tourism Authority through the API, used
 * with their permission and credited on every section that shows it.
 */
export function ExplorePage() {
  return (
    <>
      <ExploreIntro />
      <DestinationsSection />
      <ProvincesSection />
      <TravelGuideSection />
    </>
  );
}
