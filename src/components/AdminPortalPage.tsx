import { useEffect, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  ArrowLeft,
  CheckCircle2,
  Link2,
  LogIn,
  LogOut,
  Plus,
  Radio,
  Save,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Zap,
} from 'lucide-react';
import { auth, googleProvider } from '../lib/firebase';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  deleteReleaseEntry,
  publishReleaseEntry,
  saveLiveSiteConfig,
  SITE_CONFIG_LIMITS,
  type LiveReleaseEntry,
  type LiveSiteConfig,
} from '../lib/siteConfig';
import {
  ADS_CONFIG_LIMITS,
  saveLiveAdsConfig,
  type LiveAdsConfig,
} from '../lib/adsConfig';
import type { Language } from '../data/translations';

export type AdminTab = 'download' | 'site' | 'ads' | 'releases';

interface AdminPortalPageProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  user: User | null;
  isAdmin: boolean;
  authReady: boolean;
  liveConfig: LiveSiteConfig;
  liveAdsConfig: LiveAdsConfig;
  liveReleases: LiveReleaseEntry[];
  onGoPublic: () => void;
}

export default function AdminPortalPage({
  lang,
  onToggleLang,
  user,
  isAdmin,
  authReady,
  liveConfig,
  liveAdsConfig,
  liveReleases,
  onGoPublic,
}: AdminPortalPageProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('download');
  const [draft, setDraft] = useState<LiveSiteConfig>(liveConfig);
  const [adsDraft, setAdsDraft] = useState<LiveAdsConfig>(liveAdsConfig);
  const [saving, setSaving] = useState(false);
  const [savingAds, setSavingAds] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [newEp, setNewEp] = useState('EP 04');
  const [newVersion, setNewVersion] = useState('v1.3.0');
  const [newTitleEn, setNewTitleEn] = useState('');
  const [newTitleMy, setNewTitleMy] = useState('');
  const [newSummaryEn, setNewSummaryEn] = useState('');
  const [newSummaryMy, setNewSummaryMy] = useState('');
  const [newReleaseUrl, setNewReleaseUrl] = useState('');
  const [publishingRelease, setPublishingRelease] = useState(false);

  useEffect(() => {
    setDraft(liveConfig);
  }, [liveConfig]);

  useEffect(() => {
    setAdsDraft(liveAdsConfig);
  }, [liveAdsConfig]);

  const isMy = lang === 'my';

  const handleSignIn = async () => {
    setAuthLoading(true);
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Sign in failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    setSaving(true);
    setErrorMsg(null);
    setSaveMessage(null);
    try {
      await saveLiveSiteConfig(draft, user.uid);
      setSaveMessage(
        isMy
          ? 'Website နှင့် Download Link ကို Realtime အောင်မြင်စွာ Update လုပ်ပြီးပါပြီ။'
          : 'Live website config & download link synced in real time.',
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save configuration.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAds = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    setSavingAds(true);
    setErrorMsg(null);
    setSaveMessage(null);
    try {
      await saveLiveAdsConfig(adsDraft, user.uid);
      setSaveMessage(
        isMy
          ? 'ကြော်ငြာ (Ads) များကို Website ပေါ်တွင် Realtime Update လုပ်ပြီးပါပြီ။'
          : 'Live Ads & Sponsor banners synced across the website.',
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save ads configuration.');
    } finally {
      setSavingAds(false);
    }
  };

  const handlePublishRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    setPublishingRelease(true);
    setErrorMsg(null);
    setSaveMessage(null);
    try {
      await publishReleaseEntry(
        {
          ep: newEp,
          version: newVersion,
          titleEn: newTitleEn,
          titleMy: newTitleMy,
          summaryEn: newSummaryEn,
          summaryMy: newSummaryMy,
          downloadUrl: newReleaseUrl,
        },
        user.uid,
      );
      setNewTitleEn('');
      setNewTitleMy('');
      setNewSummaryEn('');
      setNewSummaryMy('');
      setNewReleaseUrl('');
      setSaveMessage(
        isMy
          ? 'Changelog ဗားရှင်းအသစ်ကို တိုက်ရိုက်ထည့်သွင်းပြီးပါပြီ။'
          : 'New release published live to the Changelog timeline.',
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to publish release.');
    } finally {
      setPublishingRelease(false);
    }
  };

  const handleDeleteRelease = async (id: string) => {
    if (!user || !isAdmin) return;
    setErrorMsg(null);
    try {
      await deleteReleaseEntry(id);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete release.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FBFD] bg-anime-halftone text-[#0F172A]">
      {/* Standalone Admin Top Bar */}
      <header className="sticky top-0 z-30 border-b border-teal-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[960px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2DD4BF] to-[#06B6D4] text-white shadow-sm">
              <Zap className="h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <span className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
              Turbo X Admin
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center rounded-xl border border-teal-200/80 bg-[#F7FBFD] p-1">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`min-h-[30px] rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  lang === 'en' ? 'bg-[#0F172A] text-white' : 'text-[#475569]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('my')}
                className={`min-h-[30px] rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  lang === 'my' ? 'bg-[#0F172A] text-white' : 'text-[#475569]'
                }`}
              >
                မြန်မာ
              </button>
            </div>

            <button
              type="button"
              onClick={onGoPublic}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0F172A] hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isMy ? 'Public Website သို့' : 'Public Website'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[960px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="rounded-3xl border-[1.5px] border-cyan-100 bg-white p-6 shadow-bento sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0D9488]">
            <Radio className="h-4 w-4" aria-hidden="true" />
            <span>{isMy ? 'သီးသန့် Realtime ထိန်းချုပ်ခန်း' : 'Standalone Realtime Control Center'}</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            {isMy
              ? 'Website · Download Link · Ads စီမံခန့်ခွဲမှု'
              : 'Website · Download Link · Ads Manager'}
          </h1>
          <p className="mt-1.5 text-sm text-[#475569]">
            {isMy
              ? 'ဤစာမျက်နှာသည် Admin သီးသန့်ဖြစ်ပြီး Public Website တွင် မမြင်ရပါ။'
              : 'This private admin console is completely separate from the public landing page.'}
          </p>

          {/* Auth Gate */}
          <div className="mt-6 rounded-2xl border border-cyan-100 bg-[#F7FBFD] p-4">
            {!authReady ? (
              <p className="text-xs font-medium text-[#475569]">
                {isMy ? 'အကောင့်အခြေအနေ စစ်ဆေးနေပါသည်...' : 'Checking authentication state...'}
              </p>
            ) : !user ? (
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    {isMy ? 'Admin အကောင့်ဖြင့် ဝင်ရောက်ပါ' : 'Sign in as Site Admin'}
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {isMy
                      ? `Realtime ပြင်ဆင်ခွင့်ရှိသော Google Account (${BOOTSTRAPPED_ADMIN_EMAIL}) ဖြင့် ဝင်ရောက်ပါ။`
                      : `Sign in with verified owner Google account (${BOOTSTRAPPED_ADMIN_EMAIL}) to manage live settings.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={authLoading}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60"
                >
                  <LogIn className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                  <span>
                    {authLoading
                      ? 'Signing in...'
                      : isMy
                        ? 'Google ဖြင့်ဝင်မည်'
                        : 'Sign in with Google'}
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {isAdmin ? (
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#0D9488]" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="h-5 w-5 shrink-0 text-[#E11D48]" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-display text-sm font-bold text-[#0F172A]">{user.email}</p>
                    <p className="text-xs text-[#475569]">
                      {isAdmin
                        ? isMy
                          ? 'Admin အတည်ပြုပြီး · Realtime ပြင်ဆင်နိုင်သည်'
                          : 'Verified Admin · Live editing enabled'
                        : isMy
                          ? 'ခွင့်ပြုချက်မရှိပါ · Admin Account မဟုတ်ပါ'
                          : 'Access denied · Not an authorized admin account'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0F172A] hover:bg-slate-50"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isMy ? 'ထွက်မည်' : 'Sign out'}</span>
                </button>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
              {errorMsg}
            </div>
          )}
          {saveMessage && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-teal-200 bg-[#F0FDFA] px-4 py-3 text-xs font-bold text-[#0F766E]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{saveMessage}</span>
            </div>
          )}

          {/* Admin Controls (Only visible when verified admin is signed in) */}
          {user && isAdmin && (
            <>
              <div className="mt-6 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F0FDFA] p-1.5 sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('download')}
                  className={`min-h-[40px] rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                    activeTab === 'download'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#0F766E] hover:bg-white/70'
                  }`}
                >
                  {isMy ? 'Download Link' : 'Download Link'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('site')}
                  className={`min-h-[40px] rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                    activeTab === 'site'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#0F766E] hover:bg-white/70'
                  }`}
                >
                  {isMy ? 'Site ထိန်းချုပ်မှု' : 'Site Control'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('ads')}
                  className={`min-h-[40px] rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                    activeTab === 'ads'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#0F766E] hover:bg-white/70'
                  }`}
                >
                  {isMy ? 'Ads ကြော်ငြာ' : 'Ads Manager'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('releases')}
                  className={`min-h-[40px] rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                    activeTab === 'releases'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#0F766E] hover:bg-white/70'
                  }`}
                >
                  {isMy ? 'Changelog' : 'Releases'}
                </button>
              </div>

              {activeTab === 'ads' ? (
                <form onSubmit={handleSaveAds} className="mt-6 space-y-4">
                  <div className="flex items-center justify-between rounded-2xl border border-teal-100 bg-[#F0FDFA] p-4">
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F172A]">
                        {isMy ? 'Website Ads ဖွင့် / ပိတ် ခလုတ်' : 'Show Ads Across Website'}
                      </p>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        {isMy
                          ? 'ဖွင့်ထားပါက စာမျက်နှာကြော်ငြာနှင့် Download Modal ကြော်ငြာများကို တိုက်ရိုက်ပြသမည်။'
                          : 'Toggle all custom sponsor banners and AdSense slots in real time.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={adsDraft.adsEnabled}
                      onClick={() =>
                        setAdsDraft({ ...adsDraft, adsEnabled: !adsDraft.adsEnabled })
                      }
                      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                        adsDraft.adsEnabled ? 'bg-[#0D9488]' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                          adsDraft.adsEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-slate-100 bg-[#F7FBFD] p-4">
                    <p className="font-display text-xs font-bold uppercase tracking-wide text-[#0891B2]">
                      {isMy ? '၁။ ပင်မစာမျက်နှာ Banner ကြော်ငြာ' : '1. Main Page Banner Ad'}
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={adsDraft.bannerTitle}
                        maxLength={ADS_CONFIG_LIMITS.titleMax}
                        placeholder="Banner Headline"
                        onChange={(e) => setAdsDraft({ ...adsDraft, bannerTitle: e.target.value })}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        value={adsDraft.bannerCtaText}
                        maxLength={ADS_CONFIG_LIMITS.ctaMax}
                        placeholder="Button Text (e.g. Visit Partner)"
                        onChange={(e) =>
                          setAdsDraft({ ...adsDraft, bannerCtaText: e.target.value })
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                      />
                    </div>
                    <input
                      type="text"
                      value={adsDraft.bannerDesc}
                      maxLength={ADS_CONFIG_LIMITS.bannerDescMax}
                      placeholder="Short banner ad description..."
                      onChange={(e) => setAdsDraft({ ...adsDraft, bannerDesc: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                    />
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="url"
                        value={adsDraft.bannerImageUrl}
                        maxLength={ADS_CONFIG_LIMITS.urlMax}
                        placeholder="Banner Image URL (https://...)"
                        onChange={(e) =>
                          setAdsDraft({ ...adsDraft, bannerImageUrl: e.target.value })
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#0F172A]"
                      />
                      <input
                        type="url"
                        value={adsDraft.bannerLinkUrl}
                        maxLength={ADS_CONFIG_LIMITS.urlMax}
                        placeholder="Target Click URL (https://...)"
                        onChange={(e) =>
                          setAdsDraft({ ...adsDraft, bannerLinkUrl: e.target.value })
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#0F172A]"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-slate-100 bg-[#F7FBFD] p-4">
                    <p className="font-display text-xs font-bold uppercase tracking-wide text-[#0891B2]">
                      {isMy ? '၂။ Download Modal ကြော်ငြာ' : '2. Download Modal Sponsor Slot'}
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={adsDraft.modalAdTitle}
                        maxLength={ADS_CONFIG_LIMITS.titleMax}
                        placeholder="Modal Ad Title"
                        onChange={(e) => setAdsDraft({ ...adsDraft, modalAdTitle: e.target.value })}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        value={adsDraft.modalAdCtaText}
                        maxLength={ADS_CONFIG_LIMITS.ctaMax}
                        placeholder="Button Text (e.g. Open)"
                        onChange={(e) =>
                          setAdsDraft({ ...adsDraft, modalAdCtaText: e.target.value })
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                      />
                    </div>
                    <input
                      type="text"
                      value={adsDraft.modalAdDesc}
                      maxLength={ADS_CONFIG_LIMITS.modalDescMax}
                      placeholder="Short modal ad description..."
                      onChange={(e) => setAdsDraft({ ...adsDraft, modalAdDesc: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                    />
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="url"
                        value={adsDraft.modalAdImageUrl}
                        maxLength={ADS_CONFIG_LIMITS.urlMax}
                        placeholder="Modal Image URL (https://...)"
                        onChange={(e) =>
                          setAdsDraft({ ...adsDraft, modalAdImageUrl: e.target.value })
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#0F172A]"
                      />
                      <input
                        type="url"
                        value={adsDraft.modalAdLinkUrl}
                        maxLength={ADS_CONFIG_LIMITS.urlMax}
                        placeholder="Modal Click URL (https://...)"
                        onChange={(e) =>
                          setAdsDraft({ ...adsDraft, modalAdLinkUrl: e.target.value })
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#0F172A]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 rounded-2xl border border-slate-100 bg-[#F7FBFD] p-4">
                    <p className="font-display text-xs font-bold uppercase tracking-wide text-[#0891B2]">
                      {isMy ? '၃။ Google AdSense (Optional)' : '3. Google AdSense (Optional)'}
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={adsDraft.adsenseClientId}
                        maxLength={ADS_CONFIG_LIMITS.adsenseClientMax}
                        placeholder="ca-pub-1234567890123456"
                        onChange={(e) =>
                          setAdsDraft({ ...adsDraft, adsenseClientId: e.target.value })
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        value={adsDraft.adsenseSlotId}
                        maxLength={ADS_CONFIG_LIMITS.adsenseSlotMax}
                        placeholder="Ad Slot ID (digits only)"
                        onChange={(e) =>
                          setAdsDraft({ ...adsDraft, adsenseSlotId: e.target.value })
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#0F172A]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingAds}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2DD4BF] via-[#06B6D4] to-[#0891B2] px-6 py-3 text-sm font-bold text-white shadow-md disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {savingAds
                        ? isMy
                          ? 'Ads သိမ်းဆည်းနေသည်...'
                          : 'Saving Ads...'
                        : isMy
                          ? 'Ads ကြော်ငြာများ Realtime သိမ်းဆည်းမည်'
                          : 'Save & Publish Ads Live'}
                    </span>
                  </button>
                </form>
              ) : activeTab !== 'releases' ? (
                <form onSubmit={handleSaveConfig} className="mt-6 space-y-4">
                  {activeTab === 'download' ? (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-[#0F172A]">
                          {isMy ? 'Primary APK Download Link (HTTPS)' : 'Primary APK Download URL (HTTPS)'}
                        </label>
                        <div className="relative mt-1.5">
                          <Link2 className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#64748B]" />
                          <input
                            type="url"
                            value={draft.downloadUrl}
                            maxLength={SITE_CONFIG_LIMITS.urlMax}
                            placeholder="https://github.com/.../TurboX_v1.2.0.apk"
                            onChange={(e) => setDraft({ ...draft, downloadUrl: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 bg-[#F7FBFD] py-2.5 pl-9 pr-3 font-mono text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0F172A]">
                          {isMy ? 'Backup Mirror Link (Optional HTTPS)' : 'Backup Mirror URL (Optional HTTPS)'}
                        </label>
                        <input
                          type="url"
                          value={draft.mirrorUrl}
                          maxLength={SITE_CONFIG_LIMITS.urlMax}
                          placeholder="https://cdn.example.com/TurboX_v1.2.0.apk"
                          onChange={(e) => setDraft({ ...draft, mirrorUrl: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2.5 font-mono text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <label className="block text-xs font-bold text-[#0F172A]">
                            {isMy ? 'ဗားရှင်း' : 'Version'}
                          </label>
                          <input
                            type="text"
                            required
                            value={draft.version}
                            maxLength={SITE_CONFIG_LIMITS.versionMax}
                            onChange={(e) => setDraft({ ...draft, version: e.target.value })}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 font-mono text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0F172A]">
                            {isMy ? 'ဖိုင်အရွယ်အစား' : 'File Size'}
                          </label>
                          <input
                            type="text"
                            required
                            value={draft.fileSize}
                            maxLength={SITE_CONFIG_LIMITS.fileSizeMax}
                            onChange={(e) => setDraft({ ...draft, fileSize: e.target.value })}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 font-mono text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0F172A]">
                            {isMy ? 'Android ဗားရှင်း' : 'Android Support'}
                          </label>
                          <input
                            type="text"
                            required
                            value={draft.androidSupport}
                            maxLength={SITE_CONFIG_LIMITS.androidSupportMax}
                            onChange={(e) =>
                              setDraft({ ...draft, androidSupport: e.target.value })
                            }
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 font-mono text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0F172A]">
                          {isMy ? 'APK ဖိုင်အမည်' : 'APK Filename'}
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.apkFilename}
                          maxLength={SITE_CONFIG_LIMITS.apkFilenameMax}
                          onChange={(e) => setDraft({ ...draft, apkFilename: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 font-mono text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0F172A]">
                          SHA-256 Checksum
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.sha256}
                          maxLength={SITE_CONFIG_LIMITS.sha256Max}
                          onChange={(e) => setDraft({ ...draft, sha256: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 font-mono text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between rounded-2xl border border-teal-100 bg-[#F0FDFA] p-4">
                        <div>
                          <p className="font-display text-sm font-bold text-[#0F172A]">
                            {isMy ? 'APK ဒေါင်းလုဒ် ဖွင့်/ပိတ် ထိန်းချုပ်ခလုတ်' : 'Public APK Downloads Active'}
                          </p>
                          <p className="mt-0.5 text-xs text-[#475569]">
                            {isMy
                              ? 'ပိတ်ထားပါက Website တစ်ခုလုံးတွင် ပြုပြင်နေဆဲ သတင်းစကားကို တိုက်ရိုက်ပြသပေးမည်။'
                              : 'Toggle off to pause public downloads immediately across all connected visitors.'}
                          </p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={draft.downloadsEnabled}
                          onClick={() =>
                            setDraft({ ...draft, downloadsEnabled: !draft.downloadsEnabled })
                          }
                          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                            draft.downloadsEnabled ? 'bg-[#0D9488]' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                              draft.downloadsEnabled ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-bold text-[#0F172A]">
                            {isMy ? 'Live ကြေညာချက် (EN)' : 'Live Banner Notice (EN)'}
                          </label>
                          <input
                            type="text"
                            value={draft.announcementEn}
                            maxLength={SITE_CONFIG_LIMITS.announcementMax}
                            placeholder="Optional live notice bar..."
                            onChange={(e) => setDraft({ ...draft, announcementEn: e.target.value })}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0F172A]">
                            {isMy ? 'Live ကြေညာချက် (မြန်မာ)' : 'Live Banner Notice (မြန်မာ)'}
                          </label>
                          <input
                            type="text"
                            value={draft.announcementMy}
                            maxLength={SITE_CONFIG_LIMITS.announcementMax}
                            placeholder="တိုက်ရိုက်ကြေညာချက် (မထည့်လည်းရ)..."
                            onChange={(e) => setDraft({ ...draft, announcementMy: e.target.value })}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-bold text-[#0F172A]">
                            {isMy ? 'Hero ခေါင်းစဉ် (EN)' : 'Hero Headline (EN)'}
                          </label>
                          <input
                            type="text"
                            required
                            value={draft.heroHeadlineEn}
                            maxLength={SITE_CONFIG_LIMITS.headlineMax}
                            onChange={(e) =>
                              setDraft({ ...draft, heroHeadlineEn: e.target.value })
                            }
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0F172A]">
                            {isMy ? 'Hero ခေါင်းစဉ် (မြန်မာ)' : 'Hero Headline (မြန်မာ)'}
                          </label>
                          <input
                            type="text"
                            required
                            value={draft.heroHeadlineMy}
                            maxLength={SITE_CONFIG_LIMITS.headlineMax}
                            onChange={(e) =>
                              setDraft({ ...draft, heroHeadlineMy: e.target.value })
                            }
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-bold text-[#0F172A]">
                            {isMy ? 'ဒေါင်းလုဒ်ပိတ်ချိန် စာသား (EN)' : 'Paused Download Message (EN)'}
                          </label>
                          <input
                            type="text"
                            value={draft.maintenanceMessageEn}
                            maxLength={SITE_CONFIG_LIMITS.maintenanceMax}
                            onChange={(e) =>
                              setDraft({ ...draft, maintenanceMessageEn: e.target.value })
                            }
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0F172A]">
                            {isMy ? 'ဒေါင်းလုဒ်ပိတ်ချိန် စာသား (မြန်မာ)' : 'Paused Download Message (မြန်မာ)'}
                          </label>
                          <input
                            type="text"
                            value={draft.maintenanceMessageMy}
                            maxLength={SITE_CONFIG_LIMITS.maintenanceMax}
                            onChange={(e) =>
                              setDraft({ ...draft, maintenanceMessageMy: e.target.value })
                            }
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7FBFD] px-3 py-2 text-xs text-[#0F172A] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2DD4BF] via-[#06B6D4] to-[#0891B2] px-6 py-3 text-sm font-bold text-white shadow-md disabled:opacity-60"
                    >
                      <Save className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {saving
                          ? isMy
                            ? 'Realtime သိမ်းဆည်းနေသည်...'
                            : 'Publishing Live...'
                          : isMy
                            ? 'Website တွင် Realtime သိမ်းဆည်းမည်'
                            : 'Save & Sync Live Now'}
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-6 space-y-5">
                  <form
                    onSubmit={handlePublishRelease}
                    className="space-y-3 rounded-2xl border border-slate-100 bg-[#F7FBFD] p-4"
                  >
                    <p className="font-display text-sm font-bold text-[#0F172A]">
                      {isMy ? 'ဗားရှင်းမှတ်တမ်းအသစ် ထည့်သွင်းမည်' : 'Publish New Episode Update'}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={newEp}
                        maxLength={16}
                        placeholder="EP 04"
                        onChange={(e) => setNewEp(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        required
                        value={newVersion}
                        maxLength={32}
                        placeholder="v1.3.0"
                        onChange={(e) => setNewVersion(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#0F172A]"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={newTitleEn}
                        maxLength={140}
                        placeholder="English release title"
                        onChange={(e) => setNewTitleEn(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        required
                        value={newTitleMy}
                        maxLength={140}
                        placeholder="မြန်မာ ခေါင်းစဉ်"
                        onChange={(e) => setNewTitleMy(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <textarea
                        rows={2}
                        required
                        value={newSummaryEn}
                        maxLength={400}
                        placeholder="English summary..."
                        onChange={(e) => setNewSummaryEn(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                      />
                      <textarea
                        rows={2}
                        required
                        value={newSummaryMy}
                        maxLength={400}
                        placeholder="မြန်မာ အကျဉ်းချုပ်..."
                        onChange={(e) => setNewSummaryMy(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                      />
                    </div>
                    <input
                      type="url"
                      value={newReleaseUrl}
                      maxLength={500}
                      placeholder="Optional HTTPS release download link"
                      onChange={(e) => setNewReleaseUrl(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#0F172A]"
                    />
                    <button
                      type="submit"
                      disabled={publishingRelease}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60"
                    >
                      <Plus className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                      <span>
                        {publishingRelease
                          ? 'Publishing...'
                          : isMy
                            ? 'Timeline သို့ ထည့်မည်'
                            : 'Publish Episode'}
                      </span>
                    </button>
                  </form>

                  {liveReleases.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#64748B]">
                        {isMy ? 'Live ထည့်ထားသော ဗားရှင်းများ' : 'Live Published Releases'}
                      </p>
                      {liveReleases.map((rel) => (
                        <div
                          key={rel.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-display text-xs font-bold text-[#0F172A]">
                              {rel.ep} · {rel.version} — {isMy ? rel.titleMy : rel.titleEn}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteRelease(rel.id)}
                            aria-label="Delete release"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
