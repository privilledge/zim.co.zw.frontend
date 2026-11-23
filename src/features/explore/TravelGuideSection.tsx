import { ChevronDownIcon } from '@/components/icons';
import { ReadMore } from '@/components/ui/ReadMore';
import type { Faq } from '@/features/explore/exploreResponse';
import { TourismCredit } from '@/features/explore/TourismCredit';
import { useTravelGuide } from '@/features/explore/useExplore';

/** FAQs in the order the source lists them, grouped under their category. */
function groupFaqs(faqs: readonly Faq[]): { category: string; faqs: Faq[] }[] {
  const groups = new Map<string, Faq[]>();
  for (const faq of faqs) {
    const category = faq.category ?? 'General';
    groups.set(category, [...(groups.get(category) ?? []), faq]);
  }
  return [...groups].map(([category, items]) => ({ category, faqs: items }));
}

/**
 * Planning a trip, from the Zimbabwe Tourism Authority's travel guide: the
 * fast facts a visitor needs, the background on the country and its climate,
 * the highlights, and the questions people ask before they travel.
 *
 * Longer text is previewed and opens in a popup, so the band keeps a steady
 * shape. The FAQ answers open in place, one at a time if the reader likes,
 * because an answer is short and is read next to its question.
 */
export function TravelGuideSection() {
  const { data, error, isPending, isError, refetch } = useTravelGuide();

  return (
    <section className="bg-sand-100">
      <div className="max-w-content px-page-gutter mx-auto py-16">
        <h2 className="text-section font-serif font-bold">Plan your visit</h2>
        <p className="text-muted mt-2 text-sm">
          What to know before you travel.{' '}
          <em>
            Confirm fees and opening hours with the park or operator before you travel.
          </em>
        </p>

        {isPending && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-hidden>
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="bg-sand-200 rounded-card h-24 animate-pulse motion-reduce:animate-none"
              />
            ))}
          </div>
        )}

        {isError && (
          <div
            className="border-border bg-surface rounded-card text-muted mt-8 border p-10 text-center text-sm"
            role="alert"
          >
            <p className="text-foreground font-medium">
              The travel guide could not be loaded.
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
        )}

        {data && (
          <>
            {data.facts.length > 0 && (
              <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {data.facts.map((fact) => (
                  <div
                    key={fact.key}
                    className="border-border bg-surface rounded-card border p-5"
                  >
                    <dt className="text-kicker text-muted font-semibold uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 text-sm font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {data.sections.length > 0 && (
              <ul className="mt-10 grid gap-4 lg:grid-cols-3">
                {data.sections.map((section) => (
                  <li
                    key={section.key}
                    className="border-border bg-surface rounded-card border p-6"
                  >
                    <h3 className="font-serif text-lg font-bold">{section.title}</h3>
                    <div className="mt-3">
                      <ReadMore
                        title={section.title}
                        kicker="Plan your visit"
                        paragraphs={section.paragraphs}
                        lines={5}
                        footer={<TourismCredit record={data} />}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {data.highlights.length > 0 && (
              <div className="mt-12">
                <h3 className="text-section font-serif font-bold">Highlights</h3>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {data.highlights.map((highlight) => (
                    <li
                      key={highlight.key}
                      className="border-border bg-surface rounded-card border p-6"
                    >
                      <h4 className="font-serif text-lg font-bold">{highlight.title}</h4>
                      <div className="mt-3">
                        <ReadMore
                          title={highlight.title}
                          kicker="Highlights"
                          paragraphs={highlight.paragraphs}
                          lines={4}
                          footer={<TourismCredit record={data} />}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {data.faqs.length > 0 && (
              <div className="mt-12">
                <h3 className="text-section font-serif font-bold">
                  Frequently asked questions
                </h3>
                <div className="mt-6 grid gap-8 lg:grid-cols-2">
                  {groupFaqs(data.faqs).map((group) => (
                    <div key={group.category}>
                      <h4 className="text-kicker text-muted font-semibold uppercase">
                        {group.category}
                      </h4>
                      <ul className="border-border bg-surface rounded-card divide-border mt-3 divide-y border">
                        {group.faqs.map((faq) => (
                          <li key={faq.question}>
                            <details className="group">
                              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                                {faq.question}
                                <ChevronDownIcon className="text-muted size-4 shrink-0 transition-transform group-open:rotate-180" />
                              </summary>
                              <p className="text-muted px-5 pb-4 text-sm leading-relaxed whitespace-pre-line">
                                {faq.answer}
                              </p>
                            </details>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <TourismCredit
              record={data}
              linkLabel="View the original travel guide"
              className="border-border bg-surface rounded-card mt-10 border p-4"
            />
          </>
        )}
      </div>
    </section>
  );
}
