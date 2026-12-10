import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  ChevronRight,
  Cpu,
  Crosshair,
  Flame,
  Gauge,
  Maximize2,
  Plus,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface BentoShowcaseProps {
  t: TranslationContent;
  onOpenLightbox: (tab: 'blackhole' | 'overlays') => void;
}

const CHIBI_PLUGINS_IMG = '/src/assets/images/chibi_mascot_plugins_1796795185242.jpg';
const CHIBI_GUIDE_IMG = '/src/assets/images/chibi_mascot_guide_1796795184499.jpg';

export function BentoShowcase({ t, onOpenLightbox }: BentoShowcaseProps) {
  const [selectedProfileId, setSelectedProfileId] = useState<string>(
    t.bento.profiles[0]?.id ?? 'mlbb',
  );
  const [pluginsImgErr, setPluginsImgErr] = useState(false);
  const [guideImgErr, setGuideImgErr] = useState(false);

  const activeProfile =
    t.bento.profiles.find((p) => p.id === selectedProfileId) ?? t.bento.profiles[0];

  return (
    <section id="features" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN: UI Showcase + View More */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="flex items-center gap-1.5 font-display text-lg font-bold text-[#0F172A]">
                <span>{t.bento.showcaseHeader}</span>
                <ChevronRight className="h-4 w-4 text-[#0891B2]" aria-hidden="true" />
              </h2>
              <button
                type="button"
                onClick={() => onOpenLightbox('blackhole')}
                className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-xs font-bold text-[#0891B2] transition-colors hover:text-[#0F172A]"
              >
                <span>{t.bento.viewMore}</span>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-2">
              {/* Vertical Card 1: X-Game Space Black-Hole Intro */}
              <button
                type="button"
                onClick={() => onOpenLightbox('blackhole')}
                className="group relative flex h-[300px] flex-col justify-between overflow-hidden rounded-3xl border-[1.5px] border-cyan-100 bg-[#0F172A] p-4 text-left shadow-bento transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
              >
                {/* Simulated Black-Hole Singularity Ring */}
                <div className="relative flex flex-1 items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
                    className="h-28 w-28 rounded-full border-2 border-dashed border-[#2DD4BF]/60 p-2 transition-transform duration-300 group-hover:scale-110"
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-tr from-[#06B6D4]/30 via-[#0F172A] to-[#38BDF8]/40 ring-2 ring-[#00E5FF]/50">
                      <div className="h-10 w-10 rounded-full bg-black shadow-[0_0_24px_6px_rgba(0,229,255,0.65)]" />
                    </div>
                  </motion.div>
                </div>

                <div className="relative z-10">
                  <p className="font-display text-sm font-bold text-white">
                    {t.bento.blackHoleTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-cyan-200/85">
                    {t.bento.blackHoleSub}
                  </p>
                </div>
              </button>

              {/* Vertical Card 2: Apex Holo Floating Overlay */}
              <button
                type="button"
                onClick={() => onOpenLightbox('overlays')}
                className="group relative flex h-[300px] flex-col justify-between overflow-hidden rounded-3xl border-[1.5px] border-cyan-100 bg-gradient-to-b from-[#ECFEFF] to-[#FFFFFF] p-4 text-left shadow-bento transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
              >
                {/* Simulated Floating Overlay Mini Phone UI */}
                <div className="flex flex-1 flex-col justify-center gap-2.5 transition-transform duration-300 group-hover:scale-[1.03]">
                  <div className="rounded-2xl border border-teal-200 bg-white/95 p-2.5 shadow-sm">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#0F172A] tabular-nums">
                      <span className="flex items-center gap-1 text-[#0D9488]">
                        <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                        120 FPS
                      </span>
                      <span className="text-[#475569]">18 ms</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-teal-100">
                      <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#06B6D4]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[10px] font-semibold text-[#334155] tabular-nums">
                    <div className="flex items-center gap-1 rounded-xl border border-slate-100 bg-white p-2">
                      <Cpu className="h-3 w-3 text-[#0891B2]" aria-hidden="true" />
                      <span>42% RAM</span>
                    </div>
                    <div className="flex items-center gap-1 rounded-xl border border-slate-100 bg-white p-2">
                      <Flame className="h-3 w-3 text-[#FB7185]" aria-hidden="true" />
                      <span>36.1°C</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center rounded-xl border border-dashed border-cyan-300 bg-cyan-50/70 py-2 text-[#0891B2]">
                    <Crosshair className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    {t.bento.apexHoloTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {t.bento.apexHoloSub}
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* CENTER COLUMN: Interactive Game Optimization Tags + Chibi Mascot Cards */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="rounded-3xl border-[1.5px] border-cyan-100 bg-white p-5 shadow-bento">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                {t.bento.tagsHeader}
              </h2>

              {/* Interactive Filter Tag Buttons */}
              <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label={t.bento.tagsHeader}>
                {t.bento.profiles.map((profile) => {
                  const isSelected = profile.id === activeProfile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedProfileId(profile.id)}
                      className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#2DD4BF] to-[#06B6D4] text-white shadow-sm'
                          : 'bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1]'
                      }`}
                    >
                      {profile.tag}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Recommendation Output */}
              <div className="mt-4 border-t border-slate-100 pt-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#475569]">
                    {t.bento.activePresetLabel}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#0D9488] tabular-nums">
                    {activeProfile.gainLabel}
                  </span>
                </div>
                <p className="mt-1 font-display text-sm font-bold text-[#0F172A]">
                  {activeProfile.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {activeProfile.subtitle}
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl bg-[#F7FBFD] px-2.5 py-2">
                    <div className="text-[10px] font-medium text-[#64748B]">
                      {t.bento.fpsLabel}
                    </div>
                    <div className="mt-0.5 truncate font-bold text-[#0F172A] tabular-nums">
                      {activeProfile.fpsTarget}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F7FBFD] px-2.5 py-2">
                    <div className="text-[10px] font-medium text-[#64748B]">
                      {t.bento.overlayLabel}
                    </div>
                    <div className="mt-0.5 truncate font-bold text-[#0F172A]">
                      {activeProfile.overlayStyle}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F7FBFD] px-2.5 py-2">
                    <div className="text-[10px] font-medium text-[#64748B]">
                      {t.bento.pluginLabel}
                    </div>
                    <div className="mt-0.5 truncate font-bold text-[#0F172A]">
                      {activeProfile.pluginUsed}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Two Crisp Chibi Mascot Sticker Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-3xl border-[1.5px] border-cyan-100 bg-white p-3.5 shadow-bento">
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#CCFBF1] text-[#0D9488]"
                >
                  <Plus className="h-4 w-4 stroke-[2.5]" />
                </span>
                <div className="mx-auto aspect-square w-24 overflow-hidden rounded-2xl bg-white">
                  {!pluginsImgErr ? (
                    <img
                      src={CHIBI_PLUGINS_IMG}
                      alt="Turbo X Chibi Plugins Mascot"
                      referrerPolicy="no-referrer"
                      onError={() => setPluginsImgErr(true)}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#F0FDFA] text-[#0891B2]">
                      <Wifi className="h-8 w-8" />
                    </div>
                  )}
                </div>
                <p className="mt-2 font-display text-xs font-bold text-[#0F172A] sm:text-sm">
                  {t.bento.chibiPluginsTitle}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#475569]">
                  {t.bento.chibiPluginsSub}
                </p>
              </div>

              <div className="relative rounded-3xl border-[1.5px] border-cyan-100 bg-white p-3.5 shadow-bento">
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0284C7]"
                >
                  <Check className="h-4 w-4 stroke-[2.5]" />
                </span>
                <div className="mx-auto aspect-square w-24 overflow-hidden rounded-2xl bg-white">
                  {!guideImgErr ? (
                    <img
                      src={CHIBI_GUIDE_IMG}
                      alt="Turbo X Chibi Bilingual Guide Mascot"
                      referrerPolicy="no-referrer"
                      onError={() => setGuideImgErr(true)}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#E0F2FE] text-[#0284C7]">
                      <ShieldCheck className="h-8 w-8" />
                    </div>
                  )}
                </div>
                <p className="mt-2 font-display text-xs font-bold text-[#0F172A] sm:text-sm">
                  {t.bento.chibiGuideTitle}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#475569]">
                  {t.bento.chibiGuideSub}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 3 Stacked White Feature Pill Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            {t.bento.pillars.map((pillar) => (
              <div
                key={pillar.num}
                className="flex flex-1 items-start gap-4 rounded-3xl border-[1.5px] border-cyan-100 bg-white p-5 shadow-bento transition-shadow duration-200 hover:shadow-bento-hover"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2DD4BF] to-[#06B6D4] font-display text-sm font-extrabold text-white tabular-nums shadow-sm">
                  {pillar.num}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
