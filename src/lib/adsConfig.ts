import {
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { HTTPS_URL_PATTERN } from './siteConfig';

export const ADSENSE_CLIENT_PATTERN = /^(|ca-pub-[0-9]{10,20})$/;
export const ADSENSE_SLOT_PATTERN = /^(|[0-9]{6,20})$/;

export const ADS_CONFIG_LIMITS = {
  titleMax: 100,
  bannerDescMax: 220,
  modalDescMax: 180,
  urlMax: 500,
  ctaMax: 40,
  adsenseClientMax: 40,
  adsenseSlotMax: 30,
} as const;

export interface LiveAdsConfig {
  adsEnabled: boolean;
  bannerTitle: string;
  bannerDesc: string;
  bannerImageUrl: string;
  bannerLinkUrl: string;
  bannerCtaText: string;
  modalAdTitle: string;
  modalAdDesc: string;
  modalAdImageUrl: string;
  modalAdLinkUrl: string;
  modalAdCtaText: string;
  adsenseClientId: string;
  adsenseSlotId: string;
  updatedAt?: Timestamp | null;
  updatedBy?: string;
}

export const DEFAULT_ADS_CONFIG: LiveAdsConfig = {
  adsEnabled: true,
  bannerTitle: 'Turbo X Pro Gaming Community',
  bannerDesc:
    'Get 120Hz device presets, tournament schedules, and early v1.2 plugin releases.',
  bannerImageUrl: '',
  bannerLinkUrl: '',
  bannerCtaText: 'Learn More',
  modalAdTitle: 'Sponsored Gaming Accessories',
  modalAdDesc: 'Low-latency cooling fans and gaming triggers recommended for mobile esports.',
  modalAdImageUrl: '',
  modalAdLinkUrl: '',
  modalAdCtaText: 'View Offer',
  adsenseClientId: '',
  adsenseSlotId: '',
};

function trimLimit(val: string, max: number): string {
  return val.trim().slice(0, max);
}

export function validateAdsConfigInput(input: LiveAdsConfig): string | null {
  const bannerImg = trimLimit(input.bannerImageUrl, ADS_CONFIG_LIMITS.urlMax);
  const bannerLink = trimLimit(input.bannerLinkUrl, ADS_CONFIG_LIMITS.urlMax);
  const modalImg = trimLimit(input.modalAdImageUrl, ADS_CONFIG_LIMITS.urlMax);
  const modalLink = trimLimit(input.modalAdLinkUrl, ADS_CONFIG_LIMITS.urlMax);
  const client = trimLimit(input.adsenseClientId, ADS_CONFIG_LIMITS.adsenseClientMax);
  const slot = trimLimit(input.adsenseSlotId, ADS_CONFIG_LIMITS.adsenseSlotMax);

  if (!HTTPS_URL_PATTERN.test(bannerImg)) {
    return 'Banner Image URL must start with https:// (or leave empty).';
  }
  if (!HTTPS_URL_PATTERN.test(bannerLink)) {
    return 'Banner Click Link must start with https:// (or leave empty).';
  }
  if (!HTTPS_URL_PATTERN.test(modalImg)) {
    return 'Modal Ad Image URL must start with https:// (or leave empty).';
  }
  if (!HTTPS_URL_PATTERN.test(modalLink)) {
    return 'Modal Ad Click Link must start with https:// (or leave empty).';
  }
  if (!ADSENSE_CLIENT_PATTERN.test(client)) {
    return 'AdSense Publisher ID must look like ca-pub-1234567890123456 (or leave empty).';
  }
  if (!ADSENSE_SLOT_PATTERN.test(slot)) {
    return 'AdSense Slot ID must contain digits only (or leave empty).';
  }
  return null;
}

export function subscribeLiveAdsConfig(
  onData: (config: LiveAdsConfig) => void,
  onError: (err: Error) => void,
): () => void {
  const docPath = 'adsConfig/live';
  return onSnapshot(
    doc(db, 'adsConfig', 'live'),
    (snapshot) => {
      if (!snapshot.exists()) {
        onData(DEFAULT_ADS_CONFIG);
        return;
      }
      const raw = snapshot.data();
      onData({
        adsEnabled: typeof raw.adsEnabled === 'boolean' ? raw.adsEnabled : true,
        bannerTitle: typeof raw.bannerTitle === 'string' ? raw.bannerTitle : '',
        bannerDesc: typeof raw.bannerDesc === 'string' ? raw.bannerDesc : '',
        bannerImageUrl: typeof raw.bannerImageUrl === 'string' ? raw.bannerImageUrl : '',
        bannerLinkUrl: typeof raw.bannerLinkUrl === 'string' ? raw.bannerLinkUrl : '',
        bannerCtaText: typeof raw.bannerCtaText === 'string' ? raw.bannerCtaText : '',
        modalAdTitle: typeof raw.modalAdTitle === 'string' ? raw.modalAdTitle : '',
        modalAdDesc: typeof raw.modalAdDesc === 'string' ? raw.modalAdDesc : '',
        modalAdImageUrl: typeof raw.modalAdImageUrl === 'string' ? raw.modalAdImageUrl : '',
        modalAdLinkUrl: typeof raw.modalAdLinkUrl === 'string' ? raw.modalAdLinkUrl : '',
        modalAdCtaText: typeof raw.modalAdCtaText === 'string' ? raw.modalAdCtaText : '',
        adsenseClientId: typeof raw.adsenseClientId === 'string' ? raw.adsenseClientId : '',
        adsenseSlotId: typeof raw.adsenseSlotId === 'string' ? raw.adsenseSlotId : '',
        updatedAt: (raw.updatedAt as Timestamp | undefined) ?? null,
        updatedBy: typeof raw.updatedBy === 'string' ? raw.updatedBy : undefined,
      });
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

export async function saveLiveAdsConfig(input: LiveAdsConfig, uid: string): Promise<void> {
  const validationError = validateAdsConfigInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const docPath = 'adsConfig/live';
  const payload = {
    adsEnabled: Boolean(input.adsEnabled),
    bannerTitle: trimLimit(input.bannerTitle, ADS_CONFIG_LIMITS.titleMax),
    bannerDesc: trimLimit(input.bannerDesc, ADS_CONFIG_LIMITS.bannerDescMax),
    bannerImageUrl: trimLimit(input.bannerImageUrl, ADS_CONFIG_LIMITS.urlMax),
    bannerLinkUrl: trimLimit(input.bannerLinkUrl, ADS_CONFIG_LIMITS.urlMax),
    bannerCtaText: trimLimit(input.bannerCtaText, ADS_CONFIG_LIMITS.ctaMax),
    modalAdTitle: trimLimit(input.modalAdTitle, ADS_CONFIG_LIMITS.titleMax),
    modalAdDesc: trimLimit(input.modalAdDesc, ADS_CONFIG_LIMITS.modalDescMax),
    modalAdImageUrl: trimLimit(input.modalAdImageUrl, ADS_CONFIG_LIMITS.urlMax),
    modalAdLinkUrl: trimLimit(input.modalAdLinkUrl, ADS_CONFIG_LIMITS.urlMax),
    modalAdCtaText: trimLimit(input.modalAdCtaText, ADS_CONFIG_LIMITS.ctaMax),
    adsenseClientId: trimLimit(input.adsenseClientId, ADS_CONFIG_LIMITS.adsenseClientMax),
    adsenseSlotId: trimLimit(input.adsenseSlotId, ADS_CONFIG_LIMITS.adsenseSlotMax),
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };

  try {
    await setDoc(doc(db, 'adsConfig', 'live'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}
