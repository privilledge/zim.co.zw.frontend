import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';

import { CloseIcon } from '@/components/icons';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** A small line above the title, e.g. the section it belongs to. */
  kicker?: string | undefined;
  children: ReactNode;
  /** Shown below the scrolling body, e.g. a source line. */
  footer?: ReactNode;
}

/**
 * The site's popup, for reading something in full without leaving the page.
 *
 * Built on the native `<dialog>` opened with `showModal()`, so the browser
 * handles the hard parts: focus moves in and is kept inside, Escape closes it,
 * the rest of the page is made inert, and focus returns to the button that
 * opened it. A press on the dimmed backdrop closes it too. The page behind
 * stops scrolling while it is open (see `index.css`).
 */
export function Dialog({ open, onClose, title, kicker, children, footer }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // The element is the source of truth for being open; this keeps it in step
  // with the prop. No state is set here, so it does not re-render.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      // A click whose target is the dialog itself landed on the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="bg-surface text-foreground rounded-card shadow-raised backdrop:bg-surface-inverse/60 m-auto w-[calc(100%-2rem)] max-w-2xl p-0 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[85vh] flex-col">
        <div className="border-border flex items-start justify-between gap-4 border-b px-6 py-5">
          <div>
            {kicker && (
              <p className="text-kicker text-muted font-semibold uppercase">{kicker}</p>
            )}
            <h2 id={titleId} className="text-section mt-1 font-serif font-bold">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-muted hover:text-foreground hover:bg-surface-sunken rounded-control -mr-2 grid size-9 shrink-0 place-items-center transition-colors"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div className="scrollbar-thin overflow-y-auto px-6 py-5">{children}</div>

        {footer && <div className="border-border border-t px-6 py-4">{footer}</div>}
      </div>
    </dialog>
  );
}
