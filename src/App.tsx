import { lazy, Suspense, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { MotionConfig } from 'motion/react';
import { Megaphone, Zap } from 'lucide-react';
import { TRANSLATIONS, type Language } from './data/translations';
import { auth } from './lib/firebase';
import {
  checkIsAdminUser,
  DEFAULT_LIVE_SITE_CONFIG,
  subscribeLiveSiteConfig,
  subscribePublishedReleases,
  type LiveReleaseEntry,
  type LiveSiteConfig,
} from './lib/siteConfig';
import {
  DEFAULT_ADS_CONFIG,
  subscribeLiveAdsConfig,
  type LiveAdsConfig,
} from './lib/adsConfig';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BentoShowcase } from './components/BentoShowcase';
import { AdBanner } from './components/AdBanner';
import { HolographicFeatureGrid } from './components/HolographicFeatureGrid';
import { EpisodeTimeline } from './components/EpisodeTimeline';
import { SafetyAndFaq } from './components/SafetyAndFaq';
import { DownloadModal } from './components/DownloadModal';
import { ShowcaseLightboxModal } from './components/ShowcaseLightboxModal';

const AdminPortalPage = lazy(() => import('./components/AdminPortalPage'));

function checkIsAdminRoute(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash;
  return path === '/admin' || hash === '#admin' || hash === '#/admin';
}

function MainApp() {
  const [lang, setLang] = useState<Language>('en');
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => checkIsAdminRoute());
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    open: boolean;
    tab: 'blackhole' | 'overlays';
  }>({ open: false, tab: 'blackhole' });

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [liveConfig, setLiveConfig] = useState<LiveSiteConfig>(DEFAULT_LIVE_SITE_CONFIG);
  const [liveAdsConfig, setLiveAdsConfig] = useState<LiveAdsConfig>(DEFAULT_ADS_CONFIG);
  const [liveReleases, setLiveReleases] = useState<LiveReleaseEntry[]>([]);
  const [runtimeError, setRuntimeError] = useState<Error | null>(null);

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(checkIsAdminRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (!isAdminRoute) {
      setAuthReady(true);
      return;
    }
    const unsubAuth = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const adminFlag = await checkIsAdminUser(
          nextUser.uid,
          nextUser.email,
          nextUser.emailVerified,
        );
        setIsAdmin(adminFlag);
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubAuth;
  }, [isAdminRoute]);

  useEffect(() => {
    const unsubConfig = subscribeLiveSiteConfig(
      (cfg) => setLiveConfig(cfg),
      (err) => setRuntimeError(err),
    );
    const unsubAds = subscribeLiveAdsConfig(
      (adsCfg) => setLiveAdsConfig(adsCfg),
      (err) => setRuntimeError(err),
    );
    const unsubReleases = subscribePublishedReleases(
      (items) => setLiveReleases(items),
      (err) => setRuntimeError(err),
    );
    return () => {
      unsubConfig();
      unsubAds();
      unsubReleases();
    };
  }, []);

  if (runtimeError) {
    throw runtimeError;
  }

  const handleGoPublic = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#F7FBFD] text-sm font-semibold text-[#475569]">
            Loading Admin Console...
          </div>
        }
      >
        <AdminPortalPage
          lang={lang}
          onToggleLang={setLang}
          user={user}
          isAdmin={isAdmin}
          authReady={authReady}
          liveConfig={liveConfig}
          liveAdsConfig={liveAdsConfig}
          liveReleases={liveReleases}
          onGoPublic={handleGoPublic}
        />
      </Suspense>
    );
  }

  const t = TRANSLATIONS[lang];
  const liveAnnouncement =
    lang === 'my' ? liveConfig.announcementMy : liveConfig.announcementEn;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F7FBFD] bg-anime-halftone text-[#0F172A]">
        {/* Soft Ambient Mint & Sky Aura Blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div className="absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#CCFBF1]/65 blur-3xl" />
          <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-[#E0F2FE]/70 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#CCFBF1]/50 blur-3xl" />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar
            lang={lang}
            onToggleLang={setLang}
            t={t}
            onOpenDownload={() => setDownloadOpen(true)}
          />

          {/* Live Realtime Announcement Strip */}
          {liveAnnouncement && (
            <div className="border-b border-teal-200/80 bg-[#0F172A] px-4 py-2 text-center text-xs font-semibold text-[#5EEAD4]">
              <span className="inline-flex items-center gap-2">
                <Megaphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{liveAnnouncement}</span>
              </span>
            </div>
          )}

          <main className="flex-1">
            <HeroSection
              t={t}
              lang={lang}
              liveConfig={liveConfig}
              onOpenDownload={() => setDownloadOpen(true)}
              onOpenLightbox={(tab) => setLightboxState({ open: true, tab })}
            />

            <BentoShowcase
              t={t}
              onOpenLightbox={(tab) => setLightboxState({ open: true, tab })}
            />

            <AdBanner
              variant="leaderboard"
              lang={lang}
              adsConfig={liveAdsConfig}
            />

            <HolographicFeatureGrid t={t} />

            <EpisodeTimeline
              t={t}
              lang={lang}
              liveReleases={liveReleases}
            />

            <SafetyAndFaq t={t} />
          </main>

          {/* Quiet Clean Public Footer (Zero Admin Links) */}
          <footer className="mt-12 border-t border-teal-100/90 bg-white/80 py-10 backdrop-blur-sm">
            <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#2DD4BF] to-[#06B6D4] text-white">
                    <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                  <span className="font-display text-base font-bold text-[#0F172A]">
                    {t.brandName}
                  </span>
                </div>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[#475569]">
                  {t.footer.tagline}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">{t.footer.copyright}</p>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[#475569]">
                <a href="#features" className="hover:text-[#0F172A]">
                  {t.footer.links.features}
                </a>
                <a href="#changelog" className="hover:text-[#0F172A]">
                  {t.footer.links.changelog}
                </a>
                <a href="#safety" className="hover:text-[#0F172A]">
                  {t.footer.links.safety}
                </a>
                <button
                  type="button"
                  onClick={() => setDownloadOpen(true)}
                  className="font-bold text-[#0891B2] hover:text-[#0F172A]"
                >
                  {t.footer.links.download}
                </button>
              </div>
            </div>
          </footer>
        </div>

        <DownloadModal
          isOpen={downloadOpen}
          onClose={() => setDownloadOpen(false)}
          t={t}
          lang={lang}
          liveConfig={liveConfig}
          adsConfig={liveAdsConfig}
        />

        <ShowcaseLightboxModal
          key={`${lightboxState.open}-${lightboxState.tab}`}
          isOpen={lightboxState.open}
          initialTab={lightboxState.tab}
          onClose={() => setLightboxState((prev) => ({ ...prev, open: false }))}
          t={t}
        />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}
