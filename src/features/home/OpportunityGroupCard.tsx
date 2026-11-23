import { Link } from 'react-router';

import { CalendarClockIcon } from '@/components/icons';
import type { OpportunityGroup, OpportunityListing } from '@/features/home/homeContent';
import { opportunityIcons } from '@/features/home/iconMaps';

interface OpportunityGroupCardProps {
  group: OpportunityGroup;
  /** Deadlines in the next seven days. Null while loading or when unknown. */
  closingThisWeek: number | null;
  listings: readonly OpportunityListing[];
  /** Shown in place of the listings, e.g. while loading or after an error. */
  message?: string | undefined;
}

/**
 * One kind of opportunity: its icon, how many close this week, what it covers,
 * and the nearest deadlines.
 *
 * It only draws. Where the numbers come from, the design's placeholder copy or
 * the jobs API, is decided by the section above it. The card title and each
 * listing are separate links, so the card itself is not one: a link cannot
 * contain other links.
 */
export function OpportunityGroupCard({
  group,
  closingThisWeek,
  listings,
  message,
}: OpportunityGroupCardProps) {
  const Icon = opportunityIcons[group.iconKey];

  return (
    <div className="border-border bg-surface rounded-card shadow-raised flex h-full flex-col border p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="bg-primary-soft text-primary rounded-card flex size-12 shrink-0 items-center justify-center">
          <Icon className="size-6" />
        </span>

        {closingThisWeek !== null && closingThisWeek > 0 && (
          <span className="bg-danger-soft text-danger rounded-pill flex items-center gap-1.5 px-3 py-1 text-xs font-semibold">
            <CalendarClockIcon className="size-3.5" />
            {closingThisWeek} closing this week
          </span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-bold">
        <Link to={group.path} className="hover:text-primary transition-colors">
          {group.title}
        </Link>
      </h3>
      <p className="text-muted mt-2 mb-8 text-sm leading-relaxed">{group.description}</p>

      <div className="border-border mt-auto border-t pt-4">
        {message ? (
          <p className="text-muted py-1.5 text-sm">{message}</p>
        ) : (
          <ul>
            {listings.map((listing) => (
              <li key={`${listing.path}-${listing.title}`}>
                <Link
                  to={listing.path}
                  className="group flex items-baseline justify-between gap-3 py-1.5 text-sm"
                >
                  <span
                    className="group-hover:text-primary min-w-0 truncate transition-colors"
                    title={
                      listing.location
                        ? `${listing.title} · ${listing.location}`
                        : listing.title
                    }
                  >
                    {listing.location
                      ? `${listing.title} · ${listing.location}`
                      : listing.title}
                  </span>
                  {listing.closingLabel && (
                    <span className="text-muted shrink-0 text-xs">
                      {listing.closingLabel}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
