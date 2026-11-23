import { useState } from 'react';
import type { ReactNode } from 'react';

import { Dialog } from '@/components/ui/Dialog';

/** Static class names, so Tailwind can see every one it needs to generate. */
const CLAMP = {
  3: 'line-clamp-3',
  4: 'line-clamp-4',
  5: 'line-clamp-5',
  6: 'line-clamp-6',
} as const;

interface ReadMoreProps {
  /** Heading of the popup. */
  title: string;
  kicker?: string | undefined;
  paragraphs: readonly string[];
  /** How many lines of the first paragraph show on the page. */
  lines?: keyof typeof CLAMP;
  /** Classes for the preview paragraph, so each place keeps its own type. */
  previewClassName?: string;
  /** Classes for the button, e.g. white on a dark hero. */
  buttonClassName?: string;
  /** Shown at the foot of the popup, e.g. the source. */
  footer?: ReactNode;
}

/**
 * A fixed-size preview of some reference text, with the whole of it in a popup.
 *
 * The page shows the first paragraph cut to a set number of lines, so a block
 * is always the same height and nothing below it moves. "Read more" opens the
 * full text in the site's `Dialog`. The button only appears when there is
 * more to read than the preview can show.
 */
export function ReadMore({
  title,
  kicker,
  paragraphs,
  lines = 4,
  previewClassName = 'text-muted text-sm leading-relaxed',
  buttonClassName = 'text-primary hover:text-primary-hover',
  footer,
}: ReadMoreProps) {
  const [open, setOpen] = useState(false);
  const first = paragraphs[0];

  if (!first) return null;

  // A rough guide to whether the preview hides anything: more paragraphs, or a
  // first paragraph longer than the clamp is likely to show.
  const hasMore = paragraphs.length > 1 || first.length > lines * 70;

  return (
    <>
      <p className={`${CLAMP[lines]} ${previewClassName}`}>{first}</p>

      {hasMore && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className={`mt-3 text-sm font-medium underline underline-offset-4 transition-colors ${buttonClassName}`}
        >
          Read more<span className="sr-only"> about {title}</span>
        </button>
      )}

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        kicker={kicker}
        footer={footer}
      >
        <div className="space-y-4">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-sm leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </Dialog>
    </>
  );
}
