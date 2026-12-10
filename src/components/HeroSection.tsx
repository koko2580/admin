import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Download, Heart, Play, Sparkles } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';
import type { LiveSiteConfig } from '../lib/siteConfig';

interface HeroSectionProps {
  t: TranslationContent;
  lang: Language;
  liveConfig: LiveSiteConfig;
  onOpenDownload: () => void;
  onOpenLightbox: (tab: 'blackhole' | 'overlays') => void;
}

const HERO_MASCOT_IMG = '/src/assets/images/hero_cyber_gamer_mascot_1796795184469.jpg';

export function HeroSection({
  t,
  lang,
  liveConfig,
  onOpenDownload,
  onOpenLightbox,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgError, setImgError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 18 });

  const mascotX = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const mascotY = useTransform(springY, [-0.5, 0.5], [-12, 12]);
  const shardX = useTransform(springX, [-0.5, 0.5], [22, -22]);
  const shardY = useTransform(springY, [-0.5, 0.5], [16, -16]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % t.hero.slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [t.hero.slides.length]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentSlide = t.hero.slides[activeSlide] ?? t.hero.slides[0];
  const liveHeadline =
    lang === 'my'
      ? liveConfig.heroHeadlineMy || t.hero.headline
      : liveConfig.heroHeadlineEn || t.hero.headline;
  const liveKicker = `Turbo X Game Space · ${liveConfig.version}`;
  const liveMeta = `${liveConfig.version} · ${liveConfig.fileSize} · ${liveConfig.androidSupport} · ${
    lang === 'my' ? 'Root မလိုပါ' : 'Root-Free'
  }`;

  return (
    <section id="home" className="relative pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-16">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8"
      >
        {/* Main Hero Bento Card */}
        <div className="relative rounded-[32px] border-[1.5px] border-white/90 bg-gradient-to-br from-[#F0FDFA] via-[#99F6E4] to-[#22D3EE] p-6 shadow-bento sm:p-10 lg:p-12">
          {/* Inner decorative geometric background clipped cleanly inside card */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/55 blur-3xl" />
            <div className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#06B6D4]/25 blur-3xl" />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(15, 23, 42, 0.25) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            />
          </div>

          {/* Floating Parallax Sparkles & Pixel Hearts */}
          <motion.div
            style={{ x: shardX, y: shardY }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-visible"
          >
            <div className="absolute right-[38%] top-8 hidden rounded-xl bg-white/85 p-2 text-[#FB7185] shadow-md backdrop-blur-sm sm:block">
              <Heart className="h-4 w-4 fill-current" />
            </div>
            <div className="absolute bottom-8 right-[44%] hidden rounded-xl bg-white/85 p-2 text-[#06B6D4] shadow-md backdrop-blur-sm lg:block">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="absolute -bottom-3 right-12 hidden h-6 w-6 rotate-12 rounded-lg border-2 border-white bg-[#38BDF8] shadow-md sm:block" />
          </motion.div>

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Content Column */}
            <div className="relative z-10 flex flex-col items-start lg:col-span-7">
              {/* Clean text kicker (zero pill clutter) */}
              <p className="text-xs font-bold tracking-wide text-[#0F766E] sm:text-sm">
                {liveKicker}
              </p>

              <h1 className="mt-3 max-w-2xl text-balance font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[52px]">
                {liveHeadline}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#1E293B] sm:text-lg">
                {t.hero.summary}
              </p>

              {/* Interactive Highlight Carousel */}
              <div className="mt-6 w-full max-w-xl rounded-2xl border border-white/80 bg-white/80 p-4 backdrop-blur-md">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-sm font-bold text-[#0F172A] sm:text-base">
                        {currentSlide.title}
                      </span>
                      <span className="text-xs font-semibold text-[#0D9488] tabular-nums">
                        · {currentSlide.metric}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
                      {currentSlide.desc}
                    </p>
                  </div>
                </div>

                {/* Carousel Switcher Dots */}
                <div className="mt-3 flex items-center gap-2" role="tablist" aria-label="Hero feature highlights">
                  {t.hero.slides.map((slide, idx) => {
                    const isCurrent = idx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={slide.title}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-2.5 rounded-full transition-all duration-200 ${
                          isCurrent
                            ? 'w-8 bg-[#0F172A]'
                            : 'w-2.5 bg-[#0F172A]/25 hover:bg-[#0F172A]/45'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Primary CTA Row: Katana Slash & Glitch Download Button + Preview Button */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  onClick={onOpenDownload}
                  whileHover={{ scale: 1.025 }}
                  whileTap={{ scale: 0.975 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="group relative inline-flex min-h-[50px] items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-2xl bg-[#0F172A] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/20 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  {/* Diagonal Katana Light-Sweep */}
                  <span
                    aria-hidden="true"
                    className="katana-beam pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#00E5FF]/65 to-transparent"
                  />
                  <Download className="relative z-10 h-5 w-5 text-[#2DD4BF]" aria-hidden="true" />
                  <span className="cyber-glitch-text relative z-10">
                    {lang === 'my'
                      ? `${liveConfig.version} APK ဒေါင်းလုဒ်ဆွဲမည်`
                      : `Download ${liveConfig.version} APK`}
                  </span>
                </motion.button>

                <button
                  type="button"
                  onClick={() => onOpenLightbox('overlays')}
                  className="inline-flex min-h-[50px] items-center gap-2 whitespace-nowrap rounded-2xl border border-white bg-white/85 px-5 py-3.5 text-sm font-bold text-[#0F172A] shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <Play className="h-4 w-4 fill-current text-[#0891B2]" aria-hidden="true" />
                  <span>{t.hero.ctaPreview}</span>
                </button>
              </div>

              {/* Unboxed Clean Technical Metadata */}
              <p className="mt-4 font-mono text-xs font-medium text-[#0F172A]/80 tabular-nums sm:text-[13px]">
                {liveMeta}
              </p>
            </div>

            {/* Right Mascot Column — Sticker Pop-Out Breaking Above Top-Right Border */}
            <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
              <motion.div
                style={{ x: mascotX, y: mascotY }}
                className="relative -mt-2 w-full max-w-[340px] lg:-mt-20 lg:max-w-[390px]"
              >
                {/* Thick white anime die-cut sticker border frame */}
                <div className="group/mascot relative rounded-[36px] border-[6px] border-white bg-white p-2 shadow-[0_24px_50px_-12px_rgba(15,23,42,0.28)]">
                  <div className="relative aspect-square overflow-hidden rounded-[26px] bg-[radial-gradient(circle_at_50%_48%,#FFFFFF_58%,#ECFEFF_84%,#CCFBF1_100%)] ring-1 ring-cyan-100">
                    {!imgError ? (
                      <img
                        src={HERO_MASCOT_IMG}
                        alt="Turbo X Game Space Cyber-Gamer Anime Mascot"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-contain object-center p-1.5 mix-blend-multiply drop-shadow-[0_10px_18px_rgba(6,182,212,0.22)] transition-transform duration-300 ease-out group-hover/mascot:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#CCFBF1] to-[#E0F2FE] p-6 text-center">
                        <Sparkles className="h-12 w-12 text-[#0891B2]" />
                        <span className="mt-3 font-display text-lg font-bold text-[#0F172A]">
                          Turbo X Mascot
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Crisp corner sticker label */}
                  <div className="mt-2 flex items-center justify-between px-3 pb-1">
                    <span className="font-display text-sm font-bold text-[#0F172A]">
                      {`120Hz · ${liveConfig.version}`}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#0D9488] tabular-nums">
                      {liveConfig.fileSize}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
