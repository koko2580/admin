import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'tzmy72692@gmail.com';
export const HTTPS_URL_PATTERN = /^(|https:\/\/[^\s]+)$/;

export const SITE_CONFIG_LIMITS = {
  versionMax: 32,
  apkFilenameMax: 140,
  urlMax: 500,
  fileSizeMax: 32,
  androidSupportMax: 48,
  sha256Max: 128,
  announcementMax: 220,
  maintenanceMax: 200,
  headlineMax: 160,
} as const;

export const RELEASE_LIMITS = {
  epMax: 16,
  versionMax: 32,
  titleMax: 140,
  summaryMax: 400,
  urlMax: 500,
} as const;

export interface LiveSiteConfig {
  version: string;
  apkFilename: string;
  downloadUrl: string;
  mirrorUrl: string;
  fileSize: string;
  androidSupport: string;
  sha256: string;
  announcementEn: string;
  announcementMy: string;
  downloadsEnabled: boolean;
  maintenanceMessageEn: string;
  maintenanceMessageMy: string;
  heroHeadlineEn: string;
  heroHeadlineMy: string;
  updatedAt?: Timestamp | null;
  updatedBy?: string;
}

export interface LiveReleaseEntry {
  id: string;
  ep: string;
  version: string;
  titleEn: string;
  titleMy: string;
  summaryEn: string;
  summaryMy: string;
  downloadUrl: string;
  isPublished: boolean;
  createdAt?: Timestamp | null;
  authorId: string;
}

export const DEFAULT_LIVE_SITE_CONFIG: LiveSiteConfig = {
  version: 'v1.2.0',
  apkFilename: 'TurboX_GameSpace_v1.2.0_universal.apk',
  downloadUrl: '',
  mirrorUrl: '',
  fileSize: '18.4 MB',
  androidSupport: 'Android 8.0–16',
  sha256: '9f4a8e2c7b1d034e6f9812a4b5d7e819c3a20f6b4e91d72a5c8b0e3f1a4d7c92',
  announcementEn: '',
  announcementMy: '',
  downloadsEnabled: true,
  maintenanceMessageEn:
    'APK downloads are briefly paused while we upload a fresh build. Please check back in a few minutes.',
  maintenanceMessageMy:
    'ဗားရှင်းအသစ်တင်နေစဉ် ခဏတာ ဒေါင်းလုဒ်ပိတ်ထားပါသည်။ မကြာမီ ပြန်လည်ဖွင့်ပေးပါမည်။',
  heroHeadlineEn: 'Zero-Lag 120Hz Flow. Built for Mobile Victory.',
  heroHeadlineMy: '120Hz FPS အပြည့်နှင့် Lag ကင်းသော Anime ဂိမ်းစွမ်းအား။',
};

function sanitizeString(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function validateSiteConfigInput(input: LiveSiteConfig): string | null {
  const version = sanitizeString(input.version, SITE_CONFIG_LIMITS.versionMax);
  const apkFilename = sanitizeString(input.apkFilename, SITE_CONFIG_LIMITS.apkFilenameMax);
  const downloadUrl = sanitizeString(input.downloadUrl, SITE_CONFIG_LIMITS.urlMax);
  const mirrorUrl = sanitizeString(input.mirrorUrl, SITE_CONFIG_LIMITS.urlMax);
  const fileSize = sanitizeString(input.fileSize, SITE_CONFIG_LIMITS.fileSizeMax);
  const androidSupport = sanitizeString(input.androidSupport, SITE_CONFIG_LIMITS.androidSupportMax);
  const sha256 = sanitizeString(input.sha256, SITE_CONFIG_LIMITS.sha256Max);
  const heroHeadlineEn = sanitizeString(input.heroHeadlineEn, SITE_CONFIG_LIMITS.headlineMax);
  const heroHeadlineMy = sanitizeString(input.heroHeadlineMy, SITE_CONFIG_LIMITS.headlineMax);

  if (!version || !apkFilename || !fileSize || !androidSupport || !sha256) {
    return 'Version, APK filename, file size, Android support, and SHA-256 are required.';
  }
  if (!heroHeadlineEn || !heroHeadlineMy) {
    return 'Both English and Burmese hero headlines are required.';
  }
  if (!HTTPS_URL_PATTERN.test(downloadUrl)) {
    return 'Primary Download URL must start with https:// (or leave empty).';
  }
  if (!HTTPS_URL_PATTERN.test(mirrorUrl)) {
    return 'Mirror Download URL must start with https:// (or leave empty).';
  }
  return null;
}

export async function checkIsAdminUser(
  uid: string,
  email: string | null,
  emailVerified: boolean,
): Promise<boolean> {
  if (!emailVerified) return false;
  if (email === BOOTSTRAPPED_ADMIN_EMAIL) return true;
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function subscribeLiveSiteConfig(
  onData: (config: LiveSiteConfig, hasRemoteDoc: boolean) => void,
  onError: (err: Error) => void,
): () => void {
  const docPath = 'siteConfig/live';
  const ref = doc(db, 'siteConfig', 'live');
  return onSnapshot(
    ref,
    (snapshot) => {
      if (!snapshot.exists()) {
        onData(DEFAULT_LIVE_SITE_CONFIG, false);
        return;
      }
      const raw = snapshot.data();
      onData(
        {
          version: typeof raw.version === 'string' ? raw.version : DEFAULT_LIVE_SITE_CONFIG.version,
          apkFilename:
            typeof raw.apkFilename === 'string'
              ? raw.apkFilename
              : DEFAULT_LIVE_SITE_CONFIG.apkFilename,
          downloadUrl: typeof raw.downloadUrl === 'string' ? raw.downloadUrl : '',
          mirrorUrl: typeof raw.mirrorUrl === 'string' ? raw.mirrorUrl : '',
          fileSize:
            typeof raw.fileSize === 'string' ? raw.fileSize : DEFAULT_LIVE_SITE_CONFIG.fileSize,
          androidSupport:
            typeof raw.androidSupport === 'string'
              ? raw.androidSupport
              : DEFAULT_LIVE_SITE_CONFIG.androidSupport,
          sha256: typeof raw.sha256 === 'string' ? raw.sha256 : DEFAULT_LIVE_SITE_CONFIG.sha256,
          announcementEn: typeof raw.announcementEn === 'string' ? raw.announcementEn : '',
          announcementMy: typeof raw.announcementMy === 'string' ? raw.announcementMy : '',
          downloadsEnabled:
            typeof raw.downloadsEnabled === 'boolean' ? raw.downloadsEnabled : true,
          maintenanceMessageEn:
            typeof raw.maintenanceMessageEn === 'string'
              ? raw.maintenanceMessageEn
              : DEFAULT_LIVE_SITE_CONFIG.maintenanceMessageEn,
          maintenanceMessageMy:
            typeof raw.maintenanceMessageMy === 'string'
              ? raw.maintenanceMessageMy
              : DEFAULT_LIVE_SITE_CONFIG.maintenanceMessageMy,
          heroHeadlineEn:
            typeof raw.heroHeadlineEn === 'string'
              ? raw.heroHeadlineEn
              : DEFAULT_LIVE_SITE_CONFIG.heroHeadlineEn,
          heroHeadlineMy:
            typeof raw.heroHeadlineMy === 'string'
              ? raw.heroHeadlineMy
              : DEFAULT_LIVE_SITE_CONFIG.heroHeadlineMy,
          updatedAt: (raw.updatedAt as Timestamp | undefined) ?? null,
          updatedBy: typeof raw.updatedBy === 'string' ? raw.updatedBy : undefined,
        },
        true,
      );
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, docPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    },
  );
}

export function subscribePublishedReleases(
  onData: (releases: LiveReleaseEntry[]) => void,
  onError: (err: Error) => void,
): () => void {
  const path = 'releaseHistory';
  const q = query(
    collection(db, path),
    where('isPublished', '==', true),
    limit(20),
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items: LiveReleaseEntry[] = snapshot.docs.map((d) => {
        const raw = d.data();
        return {
          id: d.id,
          ep: String(raw.ep ?? ''),
          version: String(raw.version ?? ''),
          titleEn: String(raw.titleEn ?? ''),
          titleMy: String(raw.titleMy ?? ''),
          summaryEn: String(raw.summaryEn ?? ''),
          summaryMy: String(raw.summaryMy ?? ''),
          downloadUrl: String(raw.downloadUrl ?? ''),
          isPublished: Boolean(raw.isPublished),
          createdAt: (raw.createdAt as Timestamp | undefined) ?? null,
          authorId: String(raw.authorId ?? ''),
        };
      });
      items.sort((a, b) => {
        const aMs = a.createdAt?.toMillis?.() ?? 0;
        const bMs = b.createdAt?.toMillis?.() ?? 0;
        return bMs - aMs;
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    },
  );
}

export async function saveLiveSiteConfig(
  input: LiveSiteConfig,
  uid: string,
): Promise<void> {
  const validationError = validateSiteConfigInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const docPath = 'siteConfig/live';
  const payload = {
    version: sanitizeString(input.version, SITE_CONFIG_LIMITS.versionMax),
    apkFilename: sanitizeString(input.apkFilename, SITE_CONFIG_LIMITS.apkFilenameMax),
    downloadUrl: sanitizeString(input.downloadUrl, SITE_CONFIG_LIMITS.urlMax),
    mirrorUrl: sanitizeString(input.mirrorUrl, SITE_CONFIG_LIMITS.urlMax),
    fileSize: sanitizeString(input.fileSize, SITE_CONFIG_LIMITS.fileSizeMax),
    androidSupport: sanitizeString(input.androidSupport, SITE_CONFIG_LIMITS.androidSupportMax),
    sha256: sanitizeString(input.sha256, SITE_CONFIG_LIMITS.sha256Max),
    announcementEn: sanitizeString(input.announcementEn, SITE_CONFIG_LIMITS.announcementMax),
    announcementMy: sanitizeString(input.announcementMy, SITE_CONFIG_LIMITS.announcementMax),
    downloadsEnabled: Boolean(input.downloadsEnabled),
    maintenanceMessageEn: sanitizeString(
      input.maintenanceMessageEn,
      SITE_CONFIG_LIMITS.maintenanceMax,
    ),
    maintenanceMessageMy: sanitizeString(
      input.maintenanceMessageMy,
      SITE_CONFIG_LIMITS.maintenanceMax,
    ),
    heroHeadlineEn: sanitizeString(input.heroHeadlineEn, SITE_CONFIG_LIMITS.headlineMax),
    heroHeadlineMy: sanitizeString(input.heroHeadlineMy, SITE_CONFIG_LIMITS.headlineMax),
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };

  try {
    await setDoc(doc(db, 'siteConfig', 'live'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export interface NewReleaseInput {
  ep: string;
  version: string;
  titleEn: string;
  titleMy: string;
  summaryEn: string;
  summaryMy: string;
  downloadUrl: string;
}

export async function publishReleaseEntry(
  input: NewReleaseInput,
  uid: string,
): Promise<void> {
  const ep = sanitizeString(input.ep, RELEASE_LIMITS.epMax);
  const version = sanitizeString(input.version, RELEASE_LIMITS.versionMax);
  const titleEn = sanitizeString(input.titleEn, RELEASE_LIMITS.titleMax);
  const titleMy = sanitizeString(input.titleMy, RELEASE_LIMITS.titleMax);
  const summaryEn = sanitizeString(input.summaryEn, RELEASE_LIMITS.summaryMax);
  const summaryMy = sanitizeString(input.summaryMy, RELEASE_LIMITS.summaryMax);
  const downloadUrl = sanitizeString(input.downloadUrl, RELEASE_LIMITS.urlMax);

  if (!ep || !version || !titleEn || !titleMy || !summaryEn || !summaryMy) {
    throw new Error('All release fields (EP, Version, English/Burmese Title & Summary) are required.');
  }
  if (!HTTPS_URL_PATTERN.test(downloadUrl)) {
    throw new Error('Release Download URL must start with https:// (or leave empty).');
  }

  const releaseId = `rel_${Date.now()}`;
  const path = `releaseHistory/${releaseId}`;

  try {
    await setDoc(doc(db, 'releaseHistory', releaseId), {
      ep,
      version,
      titleEn,
      titleMy,
      summaryEn,
      summaryMy,
      downloadUrl,
      isPublished: true,
      createdAt: serverTimestamp(),
      authorId: uid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteReleaseEntry(releaseId: string): Promise<void> {
  const path = `releaseHistory/${releaseId}`;
  try {
    await deleteDoc(doc(db, 'releaseHistory', releaseId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
