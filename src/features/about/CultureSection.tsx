import { Photo } from '@/components/media/Photo';
import { culture } from '@/features/about/aboutContent';
import { ReadMore } from '@/components/ui/ReadMore';
import { useAbout } from '@/features/about/useAbout';
import { ArticleSourceLine } from '@/features/about/WikipediaCredit';

/**
 * Culture and heritage, from the article's culture sections.
 *
 * The main "Culture" section leads, beside the conical tower of Great
 * Zimbabwe, as in the design. The others the API sends (arts, cuisine, sports,
 * national symbols, languages) follow as cards. Each shows the start of its
 * first paragraph at a fixed height, with the full section in a popup, so six
 * sections of prose neither turn the page into a wall of text nor push the
 * layout around when one is opened.
 */
export function CultureSection() {
  const { data } = useAbout();

  if (!data || data.sections.length === 0) return null;

  const lead = data.sections.find((section) => section.key === culture.leadSectionKey);
  const others = data.sections.filter((section) => section !== lead);

  return (
    <div className="max-w-content px-page-gutter mx-auto pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-kicker text-muted font-semibold uppercase">
            {culture.kicker}
          </p>
          <h2 className="text-section mt-2.5 font-serif font-bold">{culture.title}</h2>

          {lead && (
            <div className="mt-4">
              <ReadMore
                title={lead.title}
                kicker={culture.kicker}
                paragraphs={lead.paragraphs}
                lines={6}
                footer={<ArticleSourceLine />}
              />
            </div>
          )}
        </div>

        <div className="rounded-card relative aspect-[3/2] overflow-hidden">
          <Photo photo={culture.photo} className="size-full" />
          <p className="bg-surface-inverse/80 rounded-control text-kicker absolute bottom-3 left-3 px-2.5 py-1.5 font-semibold text-white uppercase backdrop-blur-sm">
            {culture.sceneLabel}
          </p>
        </div>
      </div>

      {others.length > 0 && (
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {others.map((section) => (
            <li
              key={section.key}
              className="border-border bg-surface rounded-card flex flex-col border p-6"
            >
              <h3 className="font-serif text-lg font-bold">{section.title}</h3>
              <div className="mt-3">
                <ReadMore
                  title={section.title}
                  kicker={culture.kicker}
                  paragraphs={section.paragraphs}
                  lines={4}
                  footer={<ArticleSourceLine />}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
