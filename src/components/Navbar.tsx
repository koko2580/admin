import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Zap } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  t: TranslationContent;
  onOpenDownload: () => void;
}

export function Navbar({ lang, onToggleLang, t, onOpenDownload }: NavbarProps) {
  const [activeNav, setActiveNav] = useState<'home' | 'features' | 'changelog' | 'safety'>('home');

  const navItems: { id: 'home' | 'features' | 'changelog' | 'safety'; label: string; href: string }[] = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'features', label: t.nav.features, href: '#features' },
    { id: 'changelog', label: t.nav.changelog, href: '#changelog' },
    { id: 'safety', label: t.nav.safetyFaq, href: '#safety' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-teal-100/90 bg-[#F7FBFD]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="#home"
          onClick={() => setActiveNav('home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#06B6D4]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2DD4BF] to-[#06B6D4] text-white shadow-sm">
            <Zap className="h-5 w-5 fill-current" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
            {t.brandName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links with animated sliding underline */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveNav(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#06B6D4] ${
                  isActive ? 'text-[#0F172A]' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#06B6D4]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & Primary Download CTA */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center rounded-xl border border-teal-200/80 bg-white p-1 shadow-xs"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`min-h-[32px] shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                lang === 'en'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('my')}
              className={`min-h-[32px] shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                lang === 'my'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              မြန်မာ
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenDownload}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#2DD4BF] via-[#06B6D4] to-[#0891B2] px-4 py-2 text-xs font-bold text-white shadow-md shadow-cyan-500/20 transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.downloadBtn}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
