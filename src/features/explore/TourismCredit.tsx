import { ExternalLinkIcon } from '@/components/icons';
import type { ExploreRecord } from '@/features/explore/exploreResponse';
import { formatDate } from '@/lib/dates';

interface TourismCreditProps {
  record: ExploreRecord;
  /** What the link points at, e.g. "the original page", "this destination". */
  linkLabel?: string;
  className?: string;
}

/**
 * The credit line under anything taken from the Zimbabwe Tourism Authority:
 * whose text and images they are, that they are used with permission, when
 * they were last checked, and a link to the page they came from.
 */
export function TourismCredit({
  record,
  linkLabel = 'View the original page',
  className = '',
}: TourismCreditProps) {
  const checked = formatDate(record.lastVerified);

  return (
    <p className={`text-muted text-xs leading-relaxed ${className}`}>
      Text and images: {record.source}, used with permission.
      {checked && <> Last checked {checked}.</>}{' '}
      <a
        href={record.sourceUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="text-primary inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
      >
        {linkLabel}
        <ExternalLinkIcon className="size-3" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </p>
  );
}
