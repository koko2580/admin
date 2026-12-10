import { useEffect, useState } from 'react';
import { ExternalLink, Megaphone } from 'lucide-react';
import type { Language } from '../data/translations';
import {
  ADSENSE_CLIENT_PATTERN,
  ADSENSE_SLOT_PATTERN,
  type LiveAdsConfig,
} from '../lib/adsConfig';

interface AdBannerProps {
  variant: 'leaderboard' | 'compact';
  lang: Language;
  adsConfig: LiveAdsConfig;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdBanner({ variant, lang, adsConfig }: AdBannerProps) {
  const [imgError, setImgError] = useState(false);

  const isLeaderboard = variant === 'leaderboard';
  const title = isLeaderboard ? adsConfig.bannerTitle : adsConfig.modalAdTitle;
  const desc = isLeaderboard ? adsConfig.bannerDesc : adsConfig.modalAdDesc;
  const imageUrl = isLeaderboard ? adsConfig.bannerImageUrl : adsConfig.modalAdImageUrl;
  const linkUrl = isLeaderboard ? adsConfig.bannerLinkUrl : adsConfig.modalAdLinkUrl;
  const ctaText = isLeaderboard ? adsConfig.bannerCtaText : adsConfig.modalAdCtaText;

  const hasValidAdsense =
    Boolean(adsConfig.adsenseClientId && adsConfig.adsenseSlotId) &&
    ADSENSE_CLIENT_PATTERN.test(adsConfig.adsenseClientId) &&
    ADSENSE_SLOT_PATTERN.test(adsConfig.adsenseSlotId);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  useEffect(() => {
    if (!adsConfig.adsEnabled || !isLeaderboard || !hasValidAdsense) return;
    const scriptId = 'turbox-adsense-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
        adsConfig.adsenseClientId,
      )}`;
      document.head.appendChild(script);
    }
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense push errors in preview/blocked environments
    }
  }, [adsConfig.adsEnabled, adsConfig.adsenseClientId, adsConfig.adsenseSlotId, hasValidAdsense, isLeaderboard]);

  if (!adsConfig.adsEnabled) return null;

  const hasCustomContent = Boolean(title || desc || imageUrl);
  if (!hasCustomContent && !hasValidAdsense) return null;

  const hasTargetLink = Boolean(linkUrl && linkUrl.startsWith('https://'));
  const sponsoredLabel = lang === 'my' ? 'ကြော်ငြာ · Sponsored' : 'Sponsored Ad';

  if (variant === 'compact') {
    return (
      <div className="mt-4 rounded-2xl border border-cyan-100 bg-[#F7FBFD] p-3.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
          <span>{sponsoredLabel}</span>
        </div>

        <div className="mt-2 flex items-center gap-3">
          {imageUrl && !imgError ? (
            <img
              src={imageUrl}
              alt={title || 'Sponsored banner'}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 bg-white object-cover"
            />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#CCFBF1] to-[#E0F2FE] text-[#0891B2]">
              <Megaphone className="h-5 w-5" aria-hidden="true" />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-bold text-[#0F172A]">
              {title || (lang === 'my' ? 'မိတ်ဖက်ကြော်ငြာနေရာ' : 'Featured Partner')}
            </p>
            {desc && (
              <p className="mt-0.5 line-clamp-2 text-xs text-[#475569]">{desc}</p>
            )}
          </div>

          {hasTargetLink && (
            <a
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0F172A] px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              <span>{ctaText || (lang === 'my' ? 'ကြည့်မည်' : 'Open')}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <section aria-label={sponsoredLabel} className="py-4 sm:py-6">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border-[1.5px] border-cyan-100 bg-white p-5 shadow-bento sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold tracking-wide text-[#64748B]">
              {sponsoredLabel}
            </span>
          </div>

          {hasValidAdsense && (
            <div className="mt-3 overflow-hidden rounded-2xl bg-[#F7FBFD]">
              <ins
                className="adsbygoogle block"
                style={{ display: 'block' }}
                data-ad-client={adsConfig.adsenseClientId}
                data-ad-slot={adsConfig.adsenseSlotId}
                data-ad-format="auto"
                data-full-width-responsive="true"
              />
            </div>
          )}

          {hasCustomContent && (
            <div className="mt-3 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                {imageUrl && !imgError ? (
                  <img
                    src={imageUrl}
                    alt={title || 'Sponsored advertisement'}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-16 w-24 shrink-0 rounded-2xl border border-slate-100 bg-[#F7FBFD] object-cover sm:h-20 sm:w-32"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#CCFBF1] via-[#E0F2FE] to-[#FFFFFF] text-[#0891B2] ring-1 ring-cyan-100 sm:h-20 sm:w-20">
                    <Megaphone className="h-7 w-7" aria-hidden="true" />
                  </div>
                )}

                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#0F172A] sm:text-xl">
                    {title}
                  </h3>
                  {desc && (
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#475569] sm:text-sm">
                      {desc}
                    </p>
                  )}
                </div>
              </div>

              {hasTargetLink && (
                <div className="shrink-0 self-stretch sm:self-center">
                  <a
                    href={linkUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-gradient-to-r from-[#2DD4BF] via-[#06B6D4] to-[#0891B2] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-cyan-500/20 transition-transform hover:-translate-y-0.5 sm:w-auto sm:text-sm"
                  >
                    <span>{ctaText || (lang === 'my' ? 'ဆက်လက်ကြည့်ရှုမည်' : 'Visit Partner')}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
