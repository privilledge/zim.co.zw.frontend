import { parseAdvertText } from '@/features/jobs/advertText';
import type { JobDetail } from '@/features/jobs/jobResponse';

/**
 * The advert itself, section by section, as the source published it.
 *
 * Section titles come from the source, so they are set as plain headings
 * rather than with the icon tiles the curated detail pages use: there is no
 * fixed list of sections to give icons to.
 *
 * The server reads a job's own page some time after it first lists the job.
 * Until it has, there are no sections, so the summary from the list is shown
 * on its own. The sidebar always links to the original listing.
 */
export function JobAdvert({ job }: { job: JobDetail }) {
  if (job.sections.length === 0) {
    return job.description ? (
      <p className="leading-relaxed">{job.description}</p>
    ) : (
      <div />
    );
  }

  return (
    <div className="space-y-10">
      {job.sections.map((section, index) => (
        <section key={`${index}-${section.title}`}>
          <h2 className="font-serif text-xl font-bold">{section.title}</h2>

          <div className="mt-4 space-y-3 text-sm leading-relaxed">
            {parseAdvertText(section.body).map((block, blockIndex) =>
              block.kind === 'list' ? (
                <ul key={blockIndex} className="space-y-2">
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex gap-3">
                      <span
                        aria-hidden
                        className="bg-accent rounded-pill mt-2 size-1.5 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={blockIndex} className="whitespace-pre-line">
                  {block.text}
                </p>
              ),
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
