import { useAbout } from '@/features/about/useAbout';

/**
 * The one place the page says the country profile could not be loaded.
 *
 * Every other section simply leaves itself out when there is no data, so a
 * failure reads as one message rather than four. The backend answers 503 with
 * a message of its own until it has read the article once; that message is
 * shown as it comes.
 */
export function AboutStatus() {
  const { error, isError, refetch, isFetching } = useAbout();

  if (!isError) return null;

  return (
    <div className="max-w-content px-page-gutter mx-auto pt-16">
      <div
        className="border-border bg-surface rounded-card text-muted border p-10 text-center text-sm"
        role="alert"
      >
        <p className="text-foreground font-medium">
          The country profile could not be loaded.
        </p>
        <p className="mt-1.5">{error.message}</p>
        <button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
          className="text-primary hover:text-primary-hover mt-3 font-medium underline underline-offset-4 disabled:opacity-50"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
