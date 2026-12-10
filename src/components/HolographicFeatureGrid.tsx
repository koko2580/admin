import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { GachaFeatureCard, TranslationContent } from '../data/translations';

interface HolographicFeatureGridProps {
  t: TranslationContent;
}

interface TiltCardProps {
  card: GachaFeatureCard;
  inspectLabel: string;
  onSelect: (card: GachaFeatureCard) => void;
}

function HolographicTiltCard({ card, inspectLabel, onSelect }: TiltCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovering: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 14;
    setTilt({ rx, ry, mx: px * 100, my: py * 100, hovering: true });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovering: false });
  };

  const accentBadge =
    card.accentColor === 'coral'
      ? 'text-[#E11D48]'
      : card.accentColor === 'sky'
        ? 'text-[#0284C7]'
        : 'text-[#0D9488]';

  const topBarGradient =
    card.accentColor === 'coral'
      ? 'from-[#FB7185] to-[#38BDF8]'
      : card.accentColor === 'sky'
        ? 'from-[#38BDF8] to-[#2DD4BF]'
        : 'from-[#2DD4BF] to-[#06B6D4]';

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <button
        type="button"
        onClick={() => onSelect(card)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.hovering ? 1.02 : 1})`,
          transition: tilt.hovering ? 'transform 80ms ease-out' : 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border-[1.5px] border-cyan-100 bg-white p-6 text-left shadow-bento focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
      >
        {/* Dynamic Iridescent Holographic Foil Rainbow Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.hovering ? 0.32 : 0,
            background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(0, 229, 255, 0.55), rgba(251, 113, 133, 0.32) 38%, rgba(45, 212, 191, 0.25) 68%, transparent 85%)`,
          }}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${topBarGradient}`}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className={`font-mono tabular-nums ${accentBadge}`}>
              {card.code} · {card.rarity}
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-[#64748B] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0F172A]"
              aria-hidden="true"
            />
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-[#0F172A]">
            {card.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            {card.shortDesc}
          </p>
        </div>

        <div className="relative z-10 mt-6 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#0F172A]">
              {card.specs[0]?.value}
            </span>
            <span className="font-bold text-[#0891B2]">{inspectLabel}</span>
          </div>
        </div>
      </button>
    </div>
  );
}

export function HolographicFeatureGrid({ t }: HolographicFeatureGridProps) {
  const [selectedCard, setSelectedCard] = useState<GachaFeatureCard | null>(null);

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-[#0D9488] sm:text-sm">
            {t.gacha.sectionKicker}
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {t.gacha.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            {t.gacha.sectionDesc}
          </p>
        </div>

        {/* 6 Interactive 3D Tilt Gacha Foil Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.gacha.cards.map((card) => (
            <HolographicTiltCard
              key={card.id}
              card={card}
              inspectLabel={t.gacha.inspectPrompt}
              onSelect={setSelectedCard}
            />
          ))}
        </div>

        {/* Detail Inspection Drawer Modal */}
        <AnimatePresence>
          {selectedCard && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
              onClick={() => setSelectedCard(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="gacha-modal-title"
                className="w-full max-w-lg rounded-3xl border-[1.5px] border-cyan-100 bg-white p-6 shadow-2xl sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#0D9488] tabular-nums">
                      {selectedCard.code} · {selectedCard.rarity}
                    </p>
                    <h3
                      id="gacha-modal-title"
                      className="mt-1 font-display text-2xl font-extrabold text-[#0F172A]"
                    >
                      {selectedCard.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCard(null)}
                    aria-label={t.gacha.closeDrawer}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0F172A] transition-colors hover:bg-slate-200"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {selectedCard.shortDesc}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {selectedCard.specs.map((spec) => (
                    <div key={spec.label} className="rounded-2xl bg-[#F7FBFD] p-3">
                      <div className="text-[11px] font-medium text-[#64748B]">
                        {spec.label}
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-[#0F172A] tabular-nums">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                  {selectedCard.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedCard(null)}
                    className="min-h-[42px] rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800"
                  >
                    {t.gacha.closeDrawer}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
