import { ArrowLeftIcon, ArrowRightIcon } from '@/components/icons';

interface PaginationProps {
  /** The current page, counting from 1. */
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  /** Names the control for screen readers, e.g. "Opportunity pages". */
  label: string;
  className?: string;
}

/** Pages either side of the current one before the run is cut short. */
const SIBLINGS = 1;

/**
 * The page numbers to draw: always the first and last, the current page with
 * one either side, and a gap marker wherever pages are skipped. A gap that
 * would hide a single page shows the page instead, since the marker would take
 * the same room and say less.
 */
function pageItems(page: number, pageCount: number): (number | 'gap')[] {
  const start = Math.max(2, page - SIBLINGS);
  const end = Math.min(pageCount - 1, page + SIBLINGS);
  const items: (number | 'gap')[] = [1];

  if (start === 3) items.push(2);
  else if (start > 3) items.push('gap');

  for (let number = start; number <= end; number += 1) items.push(number);

  if (end === pageCount - 2) items.push(pageCount - 1);
  else if (end < pageCount - 2) items.push('gap');

  if (pageCount > 1) items.push(pageCount);

  return items;
}

const stepClassName =
  'border-border bg-surface rounded-control hover:border-border-strong flex h-9 items-center gap-1.5 border px-3.5 text-[0.8125rem] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50';

/**
 * Previous, a run of page numbers, and Next. The numbered buttons match the
 * search results page; the run is cut down so a list hundreds of pages long
 * still fits on one line.
 */
export function Pagination({
  page,
  pageCount,
  onChange,
  label,
  className = '',
}: PaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label={label} className={`flex flex-wrap items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className={stepClassName}
      >
        <ArrowLeftIcon className="size-3.5" />
        Previous
      </button>

      {pageItems(page, pageCount).map((item, index) =>
        item === 'gap' ? (
          <span
            key={`gap-${index}`}
            className="text-muted flex size-9 items-center justify-center text-[0.8125rem]"
            aria-hidden
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Page ${item}`}
            className={[
              'rounded-control flex size-9 items-center justify-center border text-[0.8125rem] font-medium transition-colors',
              item === page
                ? 'border-primary bg-primary text-white'
                : 'border-border bg-surface hover:border-border-strong',
            ].join(' ')}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= pageCount}
        className={stepClassName}
      >
        Next
        <ArrowRightIcon className="size-3.5" />
      </button>
    </nav>
  );
}
