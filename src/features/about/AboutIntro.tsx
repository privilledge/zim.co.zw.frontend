import { useRef, useState } from 'react';

import { PauseIcon, PlayIcon } from '@/components/icons';
import { Photo } from '@/components/media/Photo';
import { aboutIntro } from '@/features/about/aboutContent';
import { splitFacts } from '@/features/about/aboutFacts';
import { ReadMore } from '@/components/ui/ReadMore';
import { useAbout } from '@/features/about/useAbout';
import { ArticleSourceLine } from '@/features/about/WikipediaCredit';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * The opening of the About page: a full-width band with a video of the country
 * behind it (or a photograph, until a video is supplied), the title, the
 * opening of the article, and the headline facts along the bottom.
 *
 * The background sits under a dark overlay so the white text keeps its
 * contrast whatever the footage does. A moving background needs a way to stop
 * it, so the video has a pause button, and visitors who ask for reduced
 * motion get the still photograph instead.
 */
export function AboutIntro() {
  const { data, isPending } = useAbout();
  const reducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [paused, setPaused] = useState(false);

  const showVideo = aboutIntro.video !== null && !videoFailed && !reducedMotion;
  const headline = data ? splitFacts(data).headline : [];

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
    setPaused(!video.paused);
  }

  return (
    <section className="bg-surface-inverse relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Photo
          photo={aboutIntro.photo}
          sizes="100vw"
          decorative
          priority
          className="size-full"
        />
        {showVideo && aboutIntro.video && (
          <video
            ref={videoRef}
            src={aboutIntro.video}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 size-full object-cover"
          />
        )}
        <div className="bg-surface-inverse/55 absolute inset-0" />
        <div className="from-surface-inverse/85 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
      </div>

      <div className="max-w-content px-page-gutter mx-auto flex min-h-[32rem] flex-col justify-end pt-16 pb-10 lg:min-h-[36rem] lg:pt-20">
        <p className="text-kicker font-semibold text-white/75 uppercase">
          {aboutIntro.kicker}
        </p>

        <h1 className="text-page-title lg:text-display mt-4 font-serif font-bold text-white">
          {aboutIntro.title}
        </h1>

        <div className="mt-5 max-w-2xl">
          {data ? (
            <ReadMore
              title={aboutIntro.title}
              kicker="Overview"
              paragraphs={data.summary}
              lines={4}
              previewClassName="leading-relaxed text-white/85"
              buttonClassName="text-white hover:text-accent"
              footer={<ArticleSourceLine />}
            />
          ) : isPending ? (
            <div className="space-y-2.5" aria-hidden>
              {['w-full', 'w-11/12', 'w-10/12', 'w-7/12'].map((width) => (
                <div
                  key={width}
                  className={`h-3.5 animate-pulse rounded-full bg-white/20 motion-reduce:animate-none ${width}`}
                />
              ))}
            </div>
          ) : null}
        </div>

        {headline.length > 0 && (
          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {headline.map((fact) => (
              <div
                key={fact.key}
                className="rounded-card border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
              >
                <dt className="text-kicker font-semibold text-white/70 uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-2 font-serif text-lg font-bold text-white lg:text-xl">
                  {fact.value}
                </dd>
                {fact.detail && (
                  <dd
                    className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/70"
                    title={fact.detail}
                  >
                    {fact.detail}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        )}
      </div>

      {showVideo && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
          className="rounded-pill absolute top-5 right-5 grid size-9 place-items-center border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
        >
          {paused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
        </button>
      )}
    </section>
  );
}
