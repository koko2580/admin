import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, ShieldCheck, ScanLine } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface SafetyAndFaqProps {
  t: TranslationContent;
}

export function SafetyAndFaq({ t }: SafetyAndFaqProps) {
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'verified'>('idle');
  const [verifiedCount, setVerifiedCount] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(t.safetyFaq.faqs[0]?.id ?? null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const runLiveSafetyScan = () => {
    clearTimers();
    setScanState('scanning');
    setVerifiedCount(0);

    const stepDelay = 340;
    t.safetyFaq.checks.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setVerifiedCount(idx + 1);
        if (idx === t.safetyFaq.checks.length - 1) {
          setScanState('verified');
        }
      }, stepDelay * (idx + 1));
      timersRef.current.push(id);
    });
  };

  return (
    <section id="safety" className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-[#0D9488] sm:text-sm">
            {t.safetyFaq.sectionKicker}
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {t.safetyFaq.sectionTitle}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Interactive Anime Hex-Shield Scanner */}
          <div className="rounded-3xl border-[1.5px] border-cyan-100 bg-white p-6 shadow-bento sm:p-8 lg:col-span-6">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              {/* Glowing SVG Hexagonal Energy Shield */}
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="h-24 w-24 drop-shadow-[0_8px_18px_rgba(6,182,212,0.28)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="hexShieldGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#2DD4BF" />
                      <stop offset="50%" stopColor="#06B6D4" />
                      <stop offset="100%" stopColor="#38BDF8" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="50,4 92,27 92,73 50,96 8,73 8,27"
                    fill="#F0FDFA"
                    stroke="url(#hexShieldGrad)"
                    strokeWidth="4"
                  />
                  <polygon
                    points="50,14 83,32 83,68 50,86 17,68 17,32"
                    fill="none"
                    stroke="#06B6D4"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                </svg>
                <ShieldCheck
                  className={`absolute h-9 w-9 transition-colors duration-300 ${
                    scanState === 'verified' ? 'text-[#0D9488]' : 'text-[#0891B2]'
                  }`}
                  aria-hidden="true"
                />

                {/* Cyber Scan Beam */}
                {scanState === 'scanning' && (
                  <motion.div
                    initial={{ y: -32, opacity: 0.9 }}
                    animate={{ y: 32, opacity: 0.9 }}
                    transition={{ repeat: Infinity, repeatType: 'reverse', duration: 0.55 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute h-1 w-20 rounded-full bg-[#00E5FF] shadow-[0_0_14px_#00E5FF]"
                  />
                )}
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  {t.safetyFaq.scannerTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {t.safetyFaq.scannerDesc}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={runLiveSafetyScan}
                disabled={scanState === 'scanning'}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2DD4BF] via-[#06B6D4] to-[#0891B2] px-5 py-3 text-sm font-bold text-white shadow-md shadow-cyan-500/20 transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-80"
              >
                <ScanLine className="h-4 w-4" aria-hidden="true" />
                <span>
                  {scanState === 'scanning'
                    ? t.safetyFaq.scanningBtn
                    : t.safetyFaq.runScanBtn}
                </span>
              </button>
            </div>

            {/* 4 Integrity Trust Checks */}
            <div className="mt-6 space-y-3">
              {t.safetyFaq.checks.map((check, idx) => {
                const isChecked = scanState === 'verified' || (scanState === 'scanning' && idx < verifiedCount);
                return (
                  <div
                    key={check.id}
                    className={`flex items-start gap-3 rounded-2xl border p-3.5 transition-colors duration-200 ${
                      isChecked
                        ? 'border-teal-200 bg-[#F0FDFA]'
                        : 'border-slate-100 bg-[#F7FBFD]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isChecked
                          ? 'bg-[#0D9488] text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-display text-sm font-bold text-[#0F172A]">
                          {check.title}
                        </p>
                        <span className="font-mono text-[11px] font-semibold text-[#0891B2]">
                          {check.signature}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {check.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {scanState === 'verified' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-2xl bg-[#0F172A] px-4 py-3 text-center text-xs font-bold text-[#5EEAD4]"
              >
                {t.safetyFaq.verifiedBanner}
              </motion.div>
            )}
          </div>

          {/* RIGHT: Smooth FAQ Accordion */}
          <div className="rounded-3xl border-[1.5px] border-cyan-100 bg-white p-6 shadow-bento sm:p-8 lg:col-span-6">
            <h3 className="font-display text-xl font-bold text-[#0F172A]">
              {t.safetyFaq.faqTitle}
            </h3>

            <div className="mt-5 divide-y divide-slate-100">
              {t.safetyFaq.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-3.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left font-display text-sm font-bold text-[#0F172A] transition-colors hover:text-[#0891B2] sm:text-base"
                    >
                      <span>{faq.question}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0D9488]"
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2 pb-1 text-sm leading-relaxed text-[#475569]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
