import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';
import type { LiveReleaseEntry } from '../lib/siteConfig';

interface EpisodeTimelineProps {
  t: TranslationContent;
  lang: Language;
  liveReleases: LiveReleaseEntry[];
}

export function EpisodeTimeline({ t, lang, liveReleases }: EpisodeTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="changelog" className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-[#0D9488] sm:text-sm">
            {t.timeline.sectionKicker}
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {t.timeline.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            {t.timeline.sectionDesc}
          </p>
        </div>

        {/* Timeline Track */}
        <div ref={timelineRef} className="relative mt-10 pl-8 sm:pl-12">
          {/* Background Static Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[15px] top-4 w-[3px] rounded-full bg-teal-100 sm:left-[21px]"
          />

          {/* Scroll-Animated Glowing Mint Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-4 left-[15px] top-4 w-[3px] rounded-full bg-gradient-to-b from-[#2DD4BF] via-[#06B6D4] to-[#00E5FF] shadow-[0_0_12px_rgba(6,182,212,0.55)] sm:left-[21px]"
          />

          <div className="space-y-8">
            {/* Live Published Releases from Firestore (newest first) */}
            {liveReleases.map((rel, idx) => (
              <motion.article
                key={rel.id}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="relative rounded-3xl border-[1.5px] border-teal-200 bg-white p-6 shadow-bento sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-white shadow-md sm:-left-[35px] sm:h-6 sm:w-6 ${
                    idx === 0
                      ? 'bg-gradient-to-br from-[#2DD4BF] to-[#06B6D4] ring-4 ring-cyan-100'
                      : 'bg-[#0F172A]'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-sm font-extrabold text-[#0891B2] tabular-nums">
                      {rel.ep}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-display text-sm font-bold text-[#0F172A]">
                      {rel.version}
                    </span>
                  </div>

                  {idx === 0 && (
                    <span className="inline-flex items-center gap-1 font-display text-xs font-bold text-[#E11D48]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.timeline.latestLabel}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                  {lang === 'my' ? rel.titleMy : rel.titleEn}
                </h3>

                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
                  {lang === 'my' ? rel.summaryMy : rel.summaryEn}
                </p>

                {rel.downloadUrl && (
                  <div className="mt-4">
                    <a
                      href={rel.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#F0FDFA] px-4 py-1.5 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'my' ? 'APK ဒေါင်းလုဒ်လင့်ခ်' : 'Direct Build Link'}</span>
                    </a>
                  </div>
                )}
              </motion.article>
            ))}

            {/* Built-in Core Episode Chapters */}
            {t.timeline.episodes.map((episode, index) => (
              <motion.article
                key={episode.ep}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 24,
                  delay: index * 0.06,
                }}
                className="relative rounded-3xl border-[1.5px] border-cyan-100 bg-white p-6 shadow-bento sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-white shadow-md sm:-left-[35px] sm:h-6 sm:w-6 ${
                    episode.isLatest && liveReleases.length === 0
                      ? 'bg-gradient-to-br from-[#2DD4BF] to-[#06B6D4] ring-4 ring-cyan-100'
                      : 'bg-[#0F172A]'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-sm font-extrabold text-[#0891B2] tabular-nums">
                      {episode.ep}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-display text-sm font-bold text-[#0F172A]">
                      {episode.version}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">
                      {episode.dateLabel}
                    </span>
                  </div>

                  {episode.isLatest && liveReleases.length === 0 && (
                    <span className="inline-flex items-center gap-1 font-display text-xs font-bold text-[#E11D48]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.timeline.latestLabel}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                  {episode.title}
                </h3>

                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
                  {episode.summary}
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-3">
                  {episode.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#1E293B] sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
