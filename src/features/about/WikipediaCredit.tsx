import { ExternalLinkIcon } from '@/components/icons';
import { useAbout } from '@/features/about/useAbout';
import { formatDate } from '@/lib/dates';

const linkClassName =
  'text-primary inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline';

/**
 * Credit for the text on this page.
 *
 * The facts, provinces and prose are Wikipedia's, reused under CC BY-SA 4.0.
 * That licence asks for four things wherever the text appears: credit to the
 * authors, a link to the source, a link to the licence, and a note of any
 * changes. This block gives all four. It links the exact revision that was
 * read, so the credit stays accurate after the article is edited, and the
 * live article for anyone who wants the current version.
 */
export function WikipediaCredit() {
  const { data } = useAbout();

  if (!data) return null;

  const lastChecked = formatDate(data.lastVerified);
  const article = data.title ?? 'Zimbabwe';

  return (
    <div className="max-w-content px-page-gutter mx-auto pt-16">
      <div className="border-border bg-surface rounded-card border p-6">
        <h2 className="font-serif font-bold">Source &amp; licence</h2>

        <p className="text-muted mt-3 max-w-3xl text-sm leading-relaxed">
          The text, facts and province list on this page are adapted from the{' '}
          <a
            href={data.revisionUrl ?? data.sourceUrl}
            target="_blank"
            rel="noreferrer noopener"
            className={linkClassName}
          >
            {data.source} article &ldquo;{article}&rdquo;
            <ExternalLinkIcon className="size-3" />
          </a>{' '}
          by {data.source} contributors, available under{' '}
          {data.licence && data.licenceUrl ? (
            <a
              href={data.licenceUrl}
              target="_blank"
              rel="noreferrer noopener license"
              className={linkClassName}
            >
              {data.licence}
              <ExternalLinkIcon className="size-3" />
            </a>
          ) : (
            'the licence stated on the article'
          )}
          . We selected excerpts, removed footnote markers and citations, and split the
          text into sections. The photographs are not from {data.source}.
        </p>

        <p className="text-muted mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
          {lastChecked && <span>Last checked against the article: {lastChecked}</span>}
          <a
            href={data.sourceUrl}
            target="_blank"
            rel="noreferrer noopener"
            className={linkClassName}
          >
            Read the current article
            <ExternalLinkIcon className="size-3" />
          </a>
        </p>
      </div>
    </div>
  );
}

/**
 * The one-line version, for the foot of a "Read more" popup, so the full text
 * carries its credit wherever it is read.
 */
export function ArticleSourceLine() {
  const { data } = useAbout();

  if (!data) return null;

  return (
    <p className="text-muted text-xs">
      From the{' '}
      <a
        href={data.revisionUrl ?? data.sourceUrl}
        target="_blank"
        rel="noreferrer noopener"
        className={linkClassName}
      >
        {data.source} article &ldquo;{data.title ?? 'Zimbabwe'}&rdquo;
      </a>
      {data.licence && data.licenceUrl && (
        <>
          ,{' '}
          <a
            href={data.licenceUrl}
            target="_blank"
            rel="noreferrer noopener license"
            className={linkClassName}
          >
            {data.licence}
          </a>
        </>
      )}
      . Footnotes removed.
    </p>
  );
}
