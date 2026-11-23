import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { CheckIcon, ChevronDownIcon } from '@/components/icons';

export interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  /** Ties the control to its `<label htmlFor>`, which gives it its name. */
  id: string;
  value: string;
  options: readonly DropdownOption[];
  onChange: (value: string) => void;
  /**
   * Classes for the closed control, so each place keeps its own look. The
   * chevron is drawn inside it, after the value.
   */
  className?: string;
  /** Classes for the chevron, e.g. a colour or a size. */
  chevronClassName?: string;
}

/** Gap between the control and the open list, in pixels. */
const GAP = 6;
/** Closest the open list may come to the edge of the window, in pixels. */
const EDGE = 8;
/** How long typed letters keep building one search, as on a native select. */
const TYPEAHEAD_MS = 600;

/**
 * The site's dropdown, used everywhere a `<select>` would be.
 *
 * A native select's open list is drawn by the operating system, so its hover
 * colour, corners and scrollbar cannot be styled to match the site. This is
 * the "select-only combobox" from the WAI-ARIA practices instead: focus stays
 * on the button, the highlighted option is announced through
 * `aria-activedescendant`, and the keys behave as a native select's do
 * (arrows, Home, End, Page Up and Down, Enter or Space to choose, Escape to
 * close, and typing to jump to an option).
 *
 * The open list is portalled to the end of the page and positioned against
 * the button, so a parent with `overflow: hidden`, such as a photo band or the
 * hero, cannot clip it. It opens upwards when there is not room below.
 */
export function Dropdown({
  id,
  value,
  options,
  onChange,
  className = '',
  chevronClassName = 'text-muted',
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });

  const listId = `${id}-listbox`;
  const optionId = (index: number) => `${id}-option-${index}`;
  const selectedIndex = options.findIndex((option) => option.value === value);
  const last = options.length - 1;

  function openAt(index: number) {
    setActive(Math.min(Math.max(index, 0), last));
    setOpen(true);
  }

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function choose(index: number) {
    const option = options[index];
    if (option && option.value !== value) onChange(option.value);
    close();
  }

  /** The next option whose label starts with what has been typed, or -1. */
  function matchTyped(key: string, from: number): number {
    const now = Date.now();
    const text = now - typed.current.at < TYPEAHEAD_MS ? typed.current.text + key : key;
    typed.current = { text, at: now };

    const needle = text.toLowerCase();
    // A repeated single letter cycles through the options that start with it.
    const start = text.length === 1 ? from + 1 : from;

    for (let step = 0; step < options.length; step += 1) {
      const index = (start + step) % options.length;
      if (options[index]?.label.toLowerCase().startsWith(needle)) return index;
    }
    return -1;
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const printable =
      event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;
    const current = open ? active : Math.max(selectedIndex, 0);

    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        openAt(current);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        openAt(event.key === 'Home' ? 0 : last);
      } else if (printable) {
        const match = matchTyped(event.key, current);
        if (match >= 0) openAt(match);
      }
      return;
    }

    const moves: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowUp: active - 1,
      PageDown: active + 10,
      PageUp: active - 10,
      Home: 0,
      End: last,
    };

    if (event.key in moves) {
      event.preventDefault();
      setActive(Math.min(Math.max(moves[event.key] ?? active, 0), last));
    } else if (
      event.key === 'Enter' ||
      // Space chooses, unless it falls inside a typed search such as "New York".
      (event.key === ' ' && Date.now() - typed.current.at >= TYPEAHEAD_MS)
    ) {
      event.preventDefault();
      choose(active);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      setOpen(false);
    } else if (printable) {
      event.preventDefault();
      const match = matchTyped(event.key, active);
      if (match >= 0) setActive(match);
    }
  }

  // Place the open list against the button, and keep it there on scroll and resize.
  // Writes go straight to the element's style, so placing it never re-renders.
  useLayoutEffect(() => {
    if (!open) return;

    function place() {
      const trigger = triggerRef.current;
      const list = listRef.current;
      if (!trigger || !list) return;

      const rect = trigger.getBoundingClientRect();
      list.style.minWidth = `${rect.width}px`;

      const spaceBelow = window.innerHeight - rect.bottom - GAP - EDGE;
      const spaceAbove = rect.top - GAP - EDGE;
      const upwards = list.offsetHeight > spaceBelow && spaceAbove > spaceBelow;
      list.style.maxHeight = `${Math.max(Math.min(upwards ? spaceAbove : spaceBelow, 288), 120)}px`;
      list.style.top = upwards
        ? `${rect.top - GAP - list.offsetHeight}px`
        : `${rect.bottom + GAP}px`;

      const maxLeft = window.innerWidth - EDGE - list.offsetWidth;
      list.style.left = `${Math.max(EDGE, Math.min(rect.left, maxLeft))}px`;
    }

    place();
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    return () => {
      window.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
    };
  }, [open]);

  // A press anywhere else closes the list without choosing.
  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || listRef.current?.contains(target))
        return;
      setOpen(false);
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  // Keep the highlighted option in view inside the list, without scrolling the page.
  useEffect(() => {
    const list = listRef.current;
    const option = list?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (!open || !list || !option) return;

    if (option.offsetTop < list.scrollTop) {
      list.scrollTop = option.offsetTop - 4;
    } else if (
      option.offsetTop + option.offsetHeight >
      list.scrollTop + list.clientHeight
    ) {
      list.scrollTop = option.offsetTop + option.offsetHeight - list.clientHeight + 4;
    }
  }, [open, active]);

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={(event) => {
          // Keyboard clicks (detail 0) are handled in onKeyDown.
          if (event.detail === 0) return;
          if (open) setOpen(false);
          else openAt(Math.max(selectedIndex, 0));
        }}
        onKeyDown={handleKeyDown}
        className={`flex cursor-pointer items-center justify-between gap-2 text-left ${className}`}
      >
        <span className="truncate">{options[selectedIndex]?.label ?? ''}</span>
        <ChevronDownIcon
          aria-hidden
          className={`size-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''} ${chevronClassName}`}
        />
      </button>

      {open &&
        createPortal(
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-labelledby={id}
            tabIndex={-1}
            // Keep focus on the button while the pointer is in the list.
            onMouseDown={(event) => event.preventDefault()}
            className="border-border bg-surface rounded-card shadow-raised text-foreground fixed top-0 left-0 z-50 max-w-[calc(100vw-1rem)] scrollbar-thin overflow-y-auto border p-1 font-sans text-[0.8125rem]"
          >
            {options.map((option, index) => {
              const isSelected = index === selectedIndex;
              const isActive = index === active;

              return (
                <li
                  key={option.value}
                  id={optionId(index)}
                  role="option"
                  aria-selected={isSelected}
                  data-index={index}
                  onPointerMove={() => setActive(index)}
                  onClick={() => choose(index)}
                  className={[
                    'rounded-control flex cursor-pointer items-center justify-between gap-4 px-3 py-2 transition-colors',
                    isActive ? 'bg-primary text-white' : '',
                    isSelected ? 'font-semibold' : '',
                  ].join(' ')}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <CheckIcon
                      className={`size-4 shrink-0 ${isActive ? 'text-white' : 'text-primary'}`}
                    />
                  )}
                </li>
              );
            })}
          </ul>,
          document.body,
        )}
    </>
  );
}
