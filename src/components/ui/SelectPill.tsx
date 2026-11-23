import { useSearchParams } from 'react-router';

import type { IconProps } from '@/components/icons';
import { Dropdown } from '@/components/ui/Dropdown';

interface SelectPillProps {
  /** The URL search parameter this control reads and writes. */
  param: string;
  /** Screen-reader label, e.g. "Filter by location". */
  label: string;
  options: readonly { value: string; label: string }[];
  /** The option treated as "no filter"; selecting it drops the parameter. */
  defaultValue: string;
  Icon?: (props: IconProps) => React.ReactElement;
  /** Other parameters to drop when this one changes, e.g. `page`. */
  resets?: readonly string[];
}

/**
 * A dropdown styled as a pill, backed by the URL.
 *
 * The list itself is the site's `Dropdown`, so it opens with the same green
 * highlight, rounded corners and thin scrollbar as every other dropdown.
 */
export function SelectPill({
  param,
  label,
  options,
  defaultValue,
  Icon,
  resets = [],
}: SelectPillProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const value = searchParams.get(param) ?? defaultValue;

  function handleChange(nextValue: string) {
    const next = new URLSearchParams(searchParams);
    resets.forEach((name) => next.delete(name));

    if (nextValue === defaultValue) {
      next.delete(param);
    } else {
      next.set(param, nextValue);
    }

    setSearchParams(next, { replace: true });
  }

  return (
    <div className="border-border bg-surface rounded-pill focus-within:border-primary relative flex items-center border transition-colors">
      {Icon && (
        <Icon className="text-muted pointer-events-none absolute left-3.5 size-4" />
      )}

      <label htmlFor={`select-${param}`} className="sr-only">
        {label}
      </label>
      <Dropdown
        id={`select-${param}`}
        value={value}
        options={options}
        onChange={handleChange}
        className={`py-2 pr-3.5 text-[0.8125rem] font-medium outline-none ${
          Icon ? 'pl-9' : 'pl-3.5'
        }`}
      />
    </div>
  );
}
