import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  PauseCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';
import type { LiveSiteConfig } from '../lib/siteConfig';
import type { LiveAdsConfig } from '../lib/adsConfig';
import { AdBanner } from './AdBanner';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationContent;
  lang: Language;
  liveConfig: LiveSiteConfig;
  adsConfig: LiveAdsConfig;
}

export function DownloadModal({
  isOpen,
  onClose,
  t,
  lang,
  liveConfig,
  adsConfig,
}: DownloadModalProps) {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'ready'>('idle');
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const hasDirectUrl = Boolean(liveConfig.downloadUrl && liveConfig.downloadUrl.startsWith('https://'));
  const hasMirrorUrl = Boolean(liveConfig.mirrorUrl && liveConfig.mirrorUrl.startsWith('https://'));

  useEffect(() => {
    if (!isOpen) {
      setStatus('idle');
      setProgress(0);
      setCopied(false);
    }
  }, [isOpen]);

  const triggerManifestFallback = () => {
    const manifestContent = [
      `Turbo X Game Space ${liveConfig.version} — Release Verification Manifest`,
      `Package: ${liveConfig.apkFilename}`,
      `Size: ${liveConfig.fileSize}`,
      `Compatibility: ${liveConfig.androidSupport} (Root-Free)`,
      `SHA-256: ${liveConfig.sha256}`,
    ].join('\n');

    const blob = new Blob([manifestContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${liveConfig.apkFilename.replace(/\.apk$/i, '')}_Verified_Release.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const triggerDownloadAction = () => {
    if (hasDirectUrl) {
      const anchor = document.createElement('a');
      anchor.href = liveConfig.downloadUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.download = liveConfig.apkFilename;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } else {
      triggerManifestFallback();
    }
  };

  useEffect(() => {
    if (status !== 'downloading') return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          setStatus('ready');
          triggerDownloadAction();
          return 100;
        }
        return Math.min(100, prev + 20);
      });
    }, 140);
    return () => window.clearInterval(interval);
  }, [status, liveConfig.downloadUrl, liveConfig.apkFilename]);

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(liveConfig.sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const maintenanceMsg =
    lang === 'my' ? liveConfig.maintenanceMessageMy : liveConfig.maintenanceMessageEn;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-xs"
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
            aria-labelledby="download-modal-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-[1.5px] border-cyan-100 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="download-modal-title"
                  className="font-display text-2xl font-extrabold text-[#0F172A]"
                >
                  {t.downloadModal.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#0D9488]">
                  {`Official ${liveConfig.version} Universal Signed APK`}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.downloadModal.close}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0F172A] transition-colors hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Package Metadata Grid (Synced in Real Time) */}
            <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl bg-[#F7FBFD] p-4 sm:grid-cols-3">
              <div>
                <div className="text-[11px] font-medium text-[#64748B]">
                  {t.downloadModal.fileLabel}
                </div>
                <div className="mt-0.5 truncate font-mono text-xs font-bold text-[#0F172A]">
                  {liveConfig.apkFilename}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#64748B]">
                  {t.downloadModal.sizeLabel}
                </div>
                <div className="mt-0.5 font-mono text-xs font-bold text-[#0F172A] tabular-nums">
                  {liveConfig.fileSize}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#64748B]">
                  {t.downloadModal.androidLabel}
                </div>
                <div className="mt-0.5 font-mono text-xs font-bold text-[#0F172A] tabular-nums">
                  {liveConfig.androidSupport}
                </div>
              </div>
            </div>

            {/* SHA-256 Verification Box */}
            <div className="mt-4 rounded-2xl border border-teal-100 bg-[#F0FDFA] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  {t.downloadModal.shaLabel}
                </span>
                <button
                  type="button"
                  onClick={handleCopySha}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#0F172A] shadow-xs transition-colors hover:bg-teal-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                      <span>{t.downloadModal.copiedSha}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.downloadModal.copySha}</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 break-all font-mono text-[11px] text-[#334155]">
                {liveConfig.sha256}
              </p>
            </div>

            {/* Live Download State or Maintenance Pause */}
            <div className="mt-5">
              {!liveConfig.downloadsEnabled ? (
                <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <PauseCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-amber-900">
                      {lang === 'my' ? 'ဒေါင်းလုဒ် ခေတ္တရပ်ဆိုင်းထားသည်' : 'Downloads Temporarily Paused'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-amber-800">
                      {maintenanceMsg}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {status === 'idle' && (
                    <button
                      type="button"
                      onClick={() => {
                        setProgress(20);
                        setStatus('downloading');
                      }}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#0F172A] px-6 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <Download className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                      <span>{t.downloadModal.startDownload}</span>
                    </button>
                  )}

                  {status === 'downloading' && (
                    <div className="rounded-2xl border border-cyan-200 bg-[#ECFEFF] p-4">
                      <div className="flex items-center justify-between text-xs font-bold text-[#0F172A]">
                        <span>{t.downloadModal.downloading}</span>
                        <span className="font-mono tabular-nums">{progress}%</span>
                      </div>
                      <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white">
                        <div
                          style={{ width: `${progress}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#06B6D4] transition-all duration-150"
                        />
                      </div>
                    </div>
                  )}

                  {status === 'ready' && (
                    <div className="rounded-2xl border border-teal-200 bg-[#F0FDFA] p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]"
                          aria-hidden="true"
                        />
                        <div className="flex-1">
                          <p className="font-display text-sm font-bold text-[#0F172A]">
                            {t.downloadModal.readyTitle}
                          </p>
                          <p className="mt-0.5 text-xs text-[#475569]">
                            {hasDirectUrl
                              ? `${liveConfig.apkFilename} — ${liveConfig.version}`
                              : t.downloadModal.readyDesc}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={triggerDownloadAction}
                              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                            >
                              <Download className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                              <span>{t.downloadModal.downloadAgain}</span>
                            </button>

                            {hasMirrorUrl && (
                              <a
                                href={liveConfig.mirrorUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-teal-200 bg-white px-4 py-1.5 text-xs font-bold text-[#0F172A] hover:bg-teal-50"
                              >
                                <ExternalLink className="h-3.5 w-3.5 text-[#0891B2]" aria-hidden="true" />
                                <span>{lang === 'my' ? 'Mirror Link' : 'Mirror Link'}</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Compact Ad Slot inside Download Modal */}
            <AdBanner
              variant="compact"
              lang={lang}
              adsConfig={adsConfig}
            />

            {/* 3 Quick Install Steps */}
            <div className="mt-6 border-t border-slate-100 pt-5">
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                {t.downloadModal.installTitle}
              </h3>
              <ol className="mt-3 space-y-2.5">
                {t.downloadModal.steps.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-xs leading-relaxed text-[#475569] sm:text-sm"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#CCFBF1] font-mono text-xs font-bold text-[#0F766E] tabular-nums">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
