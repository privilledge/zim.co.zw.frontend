import { SectionHeader } from '@/components/ui/SectionHeader';
import { opportunityGroups } from '@/features/home/homeContent';
import { JobsGroupCard } from '@/features/home/JobsGroupCard';
import { OpportunityGroupCard } from '@/features/home/OpportunityGroupCard';

/**
 * Jobs, internships and scholarships, grouped by kind.
 *
 * Each card leads with how many deadlines fall this week, because the closing
 * date is the reason this section exists, then lists the nearest two. Jobs
 * come live from the jobs API; the other groups have no feed yet and still
 * show the design's placeholder copy.
 */
export function OpportunitiesSection() {
  return (
    <section className="max-w-content px-page-gutter mx-auto py-16">
      <SectionHeader
        title="Opportunities closing soon"
        description="Jobs, internships and scholarships with dated deadlines and a link to the source."
        action={{ label: 'All opportunities', to: '/jobs' }}
      />

      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {opportunityGroups.map((group) => (
          <li key={group.title}>
            {group.feed === 'jobs' ? (
              <JobsGroupCard group={group} />
            ) : (
              <OpportunityGroupCard
                group={group}
                closingThisWeek={group.closingThisWeek}
                listings={group.listings}
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
