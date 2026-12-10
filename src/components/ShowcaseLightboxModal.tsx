import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Crosshair, Flame, Gauge, Sparkles, Wifi, X } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface ShowcaseLightboxModalProps {
  isOpen: boolean;
  initialTab: 'blackhole' | 'overlays';
  onClose: () => void;
  t: TranslationContent;
}

export function ShowcaseLightboxModal({
  isOpen,
  initialTab,
  onClose,
  t,
}: ShowcaseLightboxModalProps) {
  const [activeTab, setActiveTab] = useState<'blackhole' | 'overlays'>(initialTab);
  const [pulseCount, setPulseCount] = useState(0);
  const [selectedStyleId, setSelectedStyleId] = useState(t.lightbox.styles[0]?.id ?? 'apex');

  const currentStyle =
    t.lightbox.styles.find((s) => s.id === selectedStyleId) ?? t.lightbox.styles[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-[1.5px] border-cyan-100 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="lightbox-title"
                  className="font-display text-2xl font-extrabold text-[#0F172A]"
                >
                  {t.lightbox.title}
                </h2>
                <p className="mt-1 text-sm text-[#475569]">{t.lightbox.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.lightbox.close}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0F172A] transition-colors hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tab Switcher */}
            <div className="mt-5 flex gap-2 rounded-2xl bg-[#F0FDFA] p-1.5">
              <button
                type="button"
                onClick={() => setActiveTab('blackhole')}
                className={`min-h-[40px] flex-1 rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  activeTab === 'blackhole'
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : 'text-[#0F766E] hover:bg-white/60'
                }`}
              >
                {t.lightbox.tabBlackHole}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('overlays')}
                className={`min-h-[40px] flex-1 rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  activeTab === 'overlays'
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : 'text-[#0F766E] hover:bg-white/60'
                }`}
              >
                {t.lightbox.tabOverlays}
              </button>
            </div>

            {/* Interactive Simulation Stage */}
            {activeTab === 'blackhole' ? (
              <div className="mt-5 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#0F172A] p-8 text-center">
                <div className="relative flex h-44 w-44 items-center justify-center">
                  <motion.div
                    key={pulseCount}
                    initial={{ scale: 0.72, opacity: 0.4 }}
                    animate={{ scale: 1.35, opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full border-2 border-[#00E5FF]"
                  />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                    className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-dashed border-[#2DD4BF]/75 p-3"
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-tr from-[#06B6D4]/40 via-[#0F172A] to-[#38BDF8]/40 ring-2 ring-[#00E5FF]">
                      <div className="h-14 w-14 rounded-full bg-black shadow-[0_0_36px_10px_rgba(0,229,255,0.75)]" />
                    </div>
                  </motion.div>
                </div>

                <div>
                  <p className="font-display text-lg font-bold text-white">
                    {t.bento.blackHoleTitle}
                  </p>
                  <p className="mt-1 text-xs text-cyan-200">
                    {t.bento.blackHoleSub}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPulseCount((c) => c + 1)}
                    className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#2DD4BF] to-[#06B6D4] px-5 py-2 text-xs font-bold text-white shadow-md hover:opacity-95"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>{t.lightbox.triggerSingularity}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <p className="text-xs font-bold text-[#64748B]">
                  {t.lightbox.selectStyle}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {t.lightbox.styles.map((style) => {
                    const isSelected = style.id === currentStyle.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => setSelectedStyleId(style.id)}
                        className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#2DD4BF] to-[#06B6D4] text-white'
                            : 'bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1]'
                        }`}
                      >
                        {style.name}
                      </button>
                    );
                  })}
                </div>

                {/* Live Simulated Game Frame with Selected Overlay HUD */}
                <div
                  className={`mt-4 rounded-3xl border p-6 transition-colors duration-300 ${
                    currentStyle.id === 'redmagic' || currentStyle.id === 'tactical'
                      ? 'border-cyan-500/40 bg-[#0F172A] text-white'
                      : 'border-cyan-200 bg-gradient-to-br from-[#ECFEFF] to-white text-[#0F172A]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-extrabold">
                        {currentStyle.name}
                      </p>
                      <p
                        className={`text-xs ${
                          currentStyle.id === 'redmagic' || currentStyle.id === 'tactical'
                            ? 'text-cyan-300'
                            : 'text-[#0D9488]'
                        }`}
                      >
                        {currentStyle.tag}
                      </p>
                    </div>
                    <Crosshair
                      className={`h-6 w-6 ${
                        currentStyle.id === 'redmagic' ? 'text-[#FB7185]' : 'text-[#06B6D4]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 tabular-nums">
                    <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-current/10">
                      <div className="flex items-center gap-1.5 text-[11px] opacity-75">
                        <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>FPS</span>
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold">{currentStyle.fps}</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-current/10">
                      <div className="flex items-center gap-1.5 text-[11px] opacity-75">
                        <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>PING</span>
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold">{currentStyle.ping}</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-current/10">
                      <div className="flex items-center gap-1.5 text-[11px] opacity-75">
                        <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>TEMP</span>
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold">{currentStyle.temp}</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-current/10">
                      <div className="text-[11px] opacity-75">RAM</div>
                      <div className="mt-1 font-mono text-sm font-bold">{currentStyle.ram}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                {t.lightbox.close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
