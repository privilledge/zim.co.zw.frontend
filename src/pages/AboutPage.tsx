import { AboutIntro } from '@/features/about/AboutIntro';
import { AboutLinksSection } from '@/features/about/AboutLinksSection';
import { AboutStatus } from '@/features/about/AboutStatus';
import { CultureSection } from '@/features/about/CultureSection';
import { ProvincesSection } from '@/features/about/ProvincesSection';
import { QuickFactsSection } from '@/features/about/QuickFactsSection';
import { WikipediaCredit } from '@/features/about/WikipediaCredit';

/**
 * About Zimbabwe.
 *
 * Everything below the header shares one tinted band, so the reference
 * material reads as a single continuous document rather than as four separate
 * sections. The reference text comes from the Wikipedia article on Zimbabwe
 * through the API, and `WikipediaCredit` closes it with the credit and licence
 * that reuse requires. That band is owned here rather than repeated inside each part,
 * which is why these pieces render plain containers rather than `<section>`
 * elements with their own background.
 */
export function AboutPage() {
  return (
    <>
      <AboutIntro />

      <section className="bg-surface-sunken border-border border-t">
        <AboutStatus />
        <QuickFactsSection />
        <ProvincesSection />
        <CultureSection />
        <WikipediaCredit />
        <AboutLinksSection />
      </section>
    </>
  );
}
