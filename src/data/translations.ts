export type Language = 'en' | 'my';

export interface GameOptimizationProfile {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  fpsTarget: string;
  overlayStyle: string;
  pluginUsed: string;
  gainLabel: string;
}

export interface GachaFeatureCard {
  id: string;
  code: string;
  rarity: string;
  title: string;
  shortDesc: string;
  accentColor: 'mint' | 'sky' | 'coral';
  specs: { label: string; value: string }[];
  highlights: string[];
}

export interface EpisodeChapter {
  ep: string;
  version: string;
  dateLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  isLatest?: boolean;
}

export interface SafetyCheckItem {
  id: string;
  title: string;
  detail: string;
  signature: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationContent {
  brandName: string;
  nav: {
    home: string;
    features: string;
    changelog: string;
    safetyFaq: string;
    downloadBtn: string;
  };
  hero: {
    kicker: string;
    headline: string;
    summary: string;
    ctaDownload: string;
    ctaPreview: string;
    metaLine: string;
    mascotCaption: string;
    slides: {
      id: string;
      title: string;
      desc: string;
      metric: string;
    }[];
  };
  bento: {
    showcaseHeader: string;
    viewMore: string;
    blackHoleTitle: string;
    blackHoleSub: string;
    apexHoloTitle: string;
    apexHoloSub: string;
    tagsHeader: string;
    activePresetLabel: string;
    fpsLabel: string;
    overlayLabel: string;
    pluginLabel: string;
    profiles: GameOptimizationProfile[];
    chibiPluginsTitle: string;
    chibiPluginsSub: string;
    chibiGuideTitle: string;
    chibiGuideSub: string;
    pillars: {
      num: string;
      title: string;
      desc: string;
    }[];
  };
  gacha: {
    sectionKicker: string;
    sectionTitle: string;
    sectionDesc: string;
    inspectPrompt: string;
    closeDrawer: string;
    cards: GachaFeatureCard[];
  };
  timeline: {
    sectionKicker: string;
    sectionTitle: string;
    sectionDesc: string;
    latestLabel: string;
    episodes: EpisodeChapter[];
  };
  safetyFaq: {
    sectionKicker: string;
    sectionTitle: string;
    scannerTitle: string;
    scannerDesc: string;
    runScanBtn: string;
    scanningBtn: string;
    verifiedBanner: string;
    checks: SafetyCheckItem[];
    faqTitle: string;
    faqs: FaqItem[];
  };
  downloadModal: {
    title: string;
    subtitle: string;
    fileLabel: string;
    sizeLabel: string;
    androidLabel: string;
    shaLabel: string;
    copySha: string;
    copiedSha: string;
    startDownload: string;
    downloading: string;
    readyTitle: string;
    readyDesc: string;
    downloadAgain: string;
    installTitle: string;
    steps: string[];
    close: string;
  };
  lightbox: {
    title: string;
    subtitle: string;
    tabBlackHole: string;
    tabOverlays: string;
    triggerSingularity: string;
    selectStyle: string;
    styles: {
      id: string;
      name: string;
      tag: string;
      fps: string;
      ping: string;
      temp: string;
      ram: string;
    }[];
    close: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    links: {
      features: string;
      changelog: string;
      safety: string;
      download: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    brandName: 'Turbo X Game Space',
    nav: {
      home: 'Home',
      features: 'Features',
      changelog: 'Changelog',
      safetyFaq: 'Safety & FAQ',
      downloadBtn: 'Download APK',
    },
    hero: {
      kicker: 'Turbo X Game Space · Release v1.2 Stable',
      headline: 'Zero-Lag 120Hz Flow. Built for Mobile Victory.',
      summary:
        'A root-free Android game launcher and floating overlay suite with real-time frame stabilization, 5 pro HUD themes, and 5 deep RAM & thermal booster plugins.',
      ctaDownload: 'Download v1.2 APK',
      ctaPreview: 'Preview HUDs',
      metaLine: 'v1.2.0 · 18.4 MB · Android 8.0–16 · Root-Free',
      mascotCaption: '120Hz Ready · v1.2',
      slides: [
        {
          id: 'engine',
          title: '120Hz Anti-Drop Engine',
          desc: 'Locks display refresh rate and stabilizes frame pacing during intense 5v5 teamfights.',
          metric: '99.4% Frame Stability',
        },
        {
          id: 'overlays',
          title: '5 Pro Overlay HUDs',
          desc: 'Switch instantly between Apex Holo, RedMagic Cyber, Tactical Esports, and Stealth pills.',
          metric: '5 Live HUD Themes',
        },
        {
          id: 'plugins',
          title: '5 Deep Booster Plugins',
          desc: 'Pre-game RAM sweeper, cache cleaner, ping guard, and thermal auto-flush without Root.',
          metric: '11 Plugins Total',
        },
      ],
    },
    bento: {
      showcaseHeader: 'UI Showcase',
      viewMore: 'View More',
      blackHoleTitle: 'X-Game Space Intro',
      blackHoleSub: 'Black-Hole Singularity Launch',
      apexHoloTitle: 'Apex Holo Overlay',
      apexHoloSub: 'Live FPS · Ping · Aim Reticle',
      tagsHeader: 'Game Optimization Tags',
      activePresetLabel: 'Active Preset',
      fpsLabel: 'Target FPS',
      overlayLabel: 'Overlay HUD',
      pluginLabel: 'Booster Plugin',
      profiles: [
        {
          id: 'mlbb',
          tag: 'MLBB 120Hz',
          title: 'Mobile Legends: Bang Bang',
          subtitle: 'Locks 120Hz refresh during Lord & late-game clashes with zero frame dip.',
          fpsTarget: '120 FPS Lock',
          overlayStyle: 'Apex Holo Compact',
          pluginUsed: 'Auto Pre-Game Flush',
          gainLabel: '-42% Frame Drops',
        },
        {
          id: 'pubg',
          tag: 'PUBG Footsteps',
          title: 'PUBG Mobile / BGMI',
          subtitle: 'Boosts directional footstep frequencies and prioritizes UDP combat packets.',
          fpsTarget: '90–120 FPS',
          overlayStyle: 'RedMagic Cyber HUD',
          pluginUsed: 'Ping Guard + Footstep EQ',
          gainLabel: '-18ms Jitter',
        },
        {
          id: 'ff',
          tag: 'Free Fire Aim',
          title: 'Free Fire MAX',
          subtitle: 'Overlays a pixel-crisp custom crosshair reticle with touch response smoothing.',
          fpsTarget: '90 FPS Ultra',
          overlayStyle: 'Esports Reticle HUD',
          pluginUsed: 'RAM Sweeper Pro',
          gainLabel: '+28% Touch Crispness',
        },
        {
          id: 'ram',
          tag: 'Deep RAM Clean',
          title: 'Background Memory Purge',
          subtitle: 'Suspends bloated background social services cleanly before your match starts.',
          fpsTarget: 'All Games',
          overlayStyle: 'Minimal FPS Pill',
          pluginUsed: 'Cache & Storage Cleaner',
          gainLabel: '+1.6 GB Free RAM',
        },
        {
          id: 'thermal',
          tag: 'Thermal Guard',
          title: 'Sustained Cooling Profile',
          subtitle: 'Detects battery heat spikes early and triggers a lightweight thermal auto-flush.',
          fpsTarget: '60–90 FPS Steady',
          overlayStyle: 'Stealth Edge Monitor',
          pluginUsed: 'Thermal Auto-Flush',
          gainLabel: '-3.4°C Peak Heat',
        },
      ],
      chibiPluginsTitle: '11 Plugins Ready',
      chibiPluginsSub: '5 Deep Boosters + 6 Pro Tools',
      chibiGuideTitle: 'Bilingual Guide',
      chibiGuideSub: 'Interactive EN & မြန်မာ Coachmarks',
      pillars: [
        {
          num: '01',
          title: '120Hz / 144Hz Lock Engine',
          desc: 'Adaptive SurfaceFlinger frame pacing keeps high-refresh displays locked even in heavy teamfights.',
        },
        {
          num: '02',
          title: '5 Deep Phone Boosters',
          desc: 'RAM Sweeper, Cache & Storage Cleaner, Auto Pre-Game Flush, Ping Guard, and Thermal Auto-Flush.',
        },
        {
          num: '03',
          title: 'Zero-Root & Play-Safe',
          desc: 'Powered strictly by native Android APIs and Scoped Storage — zero game file modification.',
        },
      ],
    },
    gacha: {
      sectionKicker: 'v1.2 Core Architecture',
      sectionTitle: 'Explore the 6 Turbo X Core Engines',
      sectionDesc: 'Hover to tilt the holographic foil cards or click any card to inspect full technical specifications.',
      inspectPrompt: 'Inspect Specs',
      closeDrawer: 'Close Details',
      cards: [
        {
          id: 'xgamespace',
          code: '01',
          rarity: 'Signature Launcher',
          title: 'X-Game Space',
          shortDesc: 'Black-hole singularity launch animation with curated cover-art dock and automatic pre-boost.',
          accentColor: 'mint',
          specs: [
            { label: 'Launch Trigger', value: 'Singularity Core v2' },
            { label: 'Library Sync', value: 'Auto-Detect Installed APKs' },
            { label: 'Startup Boost', value: 'Under 450ms' },
          ],
          highlights: [
            'Custom portrait & landscape anime cover carousel',
            'One-tap Auto Pre-Game Flush on launch',
            'Android Photo Picker support for custom game banners',
          ],
        },
        {
          id: 'overlays',
          code: '02',
          rarity: 'Floating HUDs',
          title: '5 Overlay Styles',
          shortDesc: 'Switch live between Apex Holo, RedMagic Cyber, Minimal Pill, Esports Tactical, and Stealth Edge.',
          accentColor: 'sky',
          specs: [
            { label: 'HUD Themes', value: '5 Interactive Styles' },
            { label: 'Overlay API', value: 'SYSTEM_ALERT_WINDOW' },
            { label: 'Drag & Snap', value: 'Magnetic Edge Snap' },
          ],
          highlights: [
            'Apex Holo clean translucent mint telemetry bar',
            'RedMagic Cyber angular esports control dock',
            'Real-time FPS, Battery °C, RAM %, and Ping readouts',
          ],
        },
        {
          id: 'boosters',
          code: '03',
          rarity: 'Deep Plugins',
          title: '5 Deep Booster Plugins',
          shortDesc: 'Root-free optimization modules targeting memory pressure, storage bloat, ping jitter, and heat.',
          accentColor: 'coral',
          specs: [
            { label: 'Included Modules', value: '5 Deep Boosters' },
            { label: 'Root Access', value: 'Not Required' },
            { label: 'Avg RAM Reclaimed', value: '1.2 – 1.8 GB' },
          ],
          highlights: [
            'RAM Sweeper & Auto Pre-Game Flush before match start',
            'Cache & Storage Cleaner via safe Scoped Storage',
            'Ping Guard DNS optimizer & Thermal Auto-Flush',
          ],
        },
        {
          id: 'antidrop',
          code: '04',
          rarity: 'Frame Pacing',
          title: '120Hz Anti-Drop Suite',
          shortDesc: 'Prevents Android power-saver throttling from dropping your screen back to 60Hz mid-match.',
          accentColor: 'mint',
          specs: [
            { label: 'Refresh Targets', value: '60 / 90 / 120 / 144 Hz' },
            { label: 'Frame Variance', value: '< 1.2 ms jitter' },
            { label: 'Compatibility', value: 'Android 8.0 to 16' },
          ],
          highlights: [
            'Per-game refresh rate lock profiles',
            'Frame-time spike alert inside floating HUD',
            'Zero battery drain when outside gaming sessions',
          ],
        },
        {
          id: 'audioaim',
          code: '05',
          rarity: 'Combat Tools',
          title: 'Pro Audio & Aim Reticle',
          shortDesc: 'Crisp on-screen custom aim crosshair and footstep acoustic preset built right into the overlay.',
          accentColor: 'coral',
          specs: [
            { label: 'Crosshair Styles', value: '6 Precision Reticles' },
            { label: 'Audio EQ', value: 'Footstep Clarity Preset' },
            { label: 'Input Overhead', value: '0 ms (Touch Pass-Through)' },
          ],
          highlights: [
            'Adjustable reticle color, scale, and opacity',
            'Non-clickable pass-through overlay never blocks touch',
            'Quick DND & brightness lock toggles',
          ],
        },
        {
          id: 'tutorials',
          code: '06',
          rarity: 'Onboarding',
          title: 'Bilingual Interactive Tutorials',
          shortDesc: 'Spotlight coachmarks in English and Burmese guide you through permissions in under 30 seconds.',
          accentColor: 'sky',
          specs: [
            { label: 'Languages', value: 'English & မြန်မာ' },
            { label: 'Setup Time', value: '~25 Seconds' },
            { label: 'Guide Format', value: 'Live Spotlight Coachmarks' },
          ],
          highlights: [
            'Step-by-step Overlay & Usage Access walkthrough',
            'Instant in-app language switch anytime',
            'Beginner-friendly tooltips on every plugin toggle',
          ],
        },
      ],
    },
    timeline: {
      sectionKicker: 'Release Chronicle',
      sectionTitle: 'Turbo X Episode Update Log',
      sectionDesc: 'Follow how Turbo X evolved from a lightweight hardware telemetry monitor into a complete anime gaming suite.',
      latestLabel: 'Latest Build',
      episodes: [
        {
          ep: 'EP 01',
          version: 'v1.0 Foundation',
          dateLabel: 'Launch Arc',
          title: 'Real Hardware Telemetry & Floating Service',
          summary:
            'Introduced accurate live FPS, CPU temperature, and RAM usage monitors inside a lightweight floating Android overlay window.',
          highlights: [
            'Real-time Android hardware sensor readout',
            'Custom App Launcher dock with fast boot',
            'Touch-pass-through floating service architecture',
          ],
        },
        {
          ep: 'EP 02',
          version: 'v1.1 X-Game Space & 5 Overlays',
          dateLabel: 'Visual Arc',
          title: 'Black-Hole Singularity Intro & 120Hz Lock',
          summary:
            'Added the signature Black-Hole Singularity game launch animation alongside 5 pro HUD styles including Apex Holo and RedMagic Cyber.',
          highlights: [
            'X-Game Space Black-Hole launch effect',
            'Apex Holo & RedMagic Cyber floating HUD themes',
            'Per-game 120Hz refresh rate stabilization',
          ],
        },
        {
          ep: 'EP 03',
          version: 'v1.2 Plugins Hub & Deep Boosters',
          dateLabel: 'Current Arc',
          title: 'Bilingual Spotlight Coachmarks & 5 Deep Boosters',
          summary:
            'Expanded with the Turbo Plugins Hub, full English/Burmese interactive tutorials, and 5 root-free Deep Phone Booster modules.',
          highlights: [
            '5 Deep Boosters: RAM Sweeper, Cache Cleaner, Pre-Game Flush, Ping Guard & Thermal Auto-Flush',
            'Bilingual EN / မြန်မာ spotlight onboarding',
            'Android 16 Scoped Storage & Photo Picker compliance',
          ],
          isLatest: true,
        },
      ],
    },
    safetyFaq: {
      sectionKicker: 'Trust & Answers',
      sectionTitle: 'Play-Safe Architecture & FAQ',
      scannerTitle: 'Hex-Shield Safety Verification',
      scannerDesc:
        'Run a live integrity simulation across our four Android safety pillars to verify how Turbo X protects your account and device.',
      runScanBtn: 'Run Live Safety Check',
      scanningBtn: 'Scanning Build...',
      verifiedBanner: 'All 4 Integrity Checks Passed · Safe for Competitive Ranked Play',
      checks: [
        {
          id: 'noroot',
          title: 'No Root Required',
          detail: 'Runs 100% in standard Android user-space without modifying system partitions or unlocking bootloaders.',
          signature: 'USER_SPACE_ONLY',
        },
        {
          id: 'antiban',
          title: 'Zero Game File Modification / Anti-Ban Safe',
          detail: 'Never injects DLLs, patches OBBs, or reads game memory. Operates strictly as a system overlay & cleaner.',
          signature: 'READ_ONLY_HUD',
        },
        {
          id: 'scoped',
          title: 'Android Photo Picker & Scoped Storage Safe',
          detail: 'Uses modern Android 13–16 Scoped Storage and system Photo Picker—no broad invasive file permissions.',
          signature: 'SCOPED_API_35',
        },
        {
          id: 'sha',
          title: 'SHA-256 Verified Build',
          detail: 'Signed release APK with publicly verifiable SHA-256 checksum so your download matches the official build.',
          signature: 'SHA256_MATCHED',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          id: 'ban',
          question: 'Does Turbo X Game Space ban MLBB, PUBG, or Free Fire accounts?',
          answer:
            'No. Turbo X does not modify game APKs, OBB files, scripts, or memory addresses. Its floating overlay and aim reticle sit purely on the Android display layer, making it safe for ranked matches.',
        },
        {
          id: 'root',
          question: 'Does it work on non-rooted phones?',
          answer:
            'Yes, 100% of features—including the 120Hz lock helper, 5 floating overlay HUDs, and all 5 Deep Booster Plugins—work on standard non-rooted Android 8.0 to Android 16 devices.',
        },
        {
          id: 'install',
          question: 'How do I install and enable the Floating Overlay?',
          answer:
            'Download the v1.2 APK, allow installation from your browser, open Turbo X, and follow the 2-step Spotlight Tutorial to grant "Display over other apps" and "Usage Access".',
        },
        {
          id: 'plugins',
          question: 'What do the 5 Deep Booster Plugins actually clean?',
          answer:
            'They clear leftover app cache files, suspend idle background processes before a match starts (Pre-Game Flush), optimize DNS routes (Ping Guard), and cool down background spikes (Thermal Auto-Flush).',
        },
        {
          id: 'free',
          question: 'Is Turbo X Game Space v1.2 completely free?',
          answer:
            'Yes! All 5 overlay HUD styles, the X-Game Space Black-Hole launcher, and the Deep Booster Plugins are free to download and use with no paywalled FPS locks.',
        },
      ],
    },
    downloadModal: {
      title: 'Download Turbo X Game Space',
      subtitle: 'Official v1.2.0 Universal Signed APK',
      fileLabel: 'Package',
      sizeLabel: 'File Size',
      androidLabel: 'Compatibility',
      shaLabel: 'SHA-256 Checksum',
      copySha: 'Copy SHA-256',
      copiedSha: 'Copied!',
      startDownload: 'Start Verified Download',
      downloading: 'Verifying Checksum & Preparing APK...',
      readyTitle: 'Package Verified & Ready',
      readyDesc: 'Your TurboX_GameSpace_v1.2.0_universal.apk installer package has started downloading.',
      downloadAgain: 'Download Package Again',
      installTitle: '3-Step Quick Install',
      steps: [
        'Tap the downloaded APK notification and allow "Install unknown apps" for your browser.',
        'Open Turbo X Game Space and select English or မြန်မာ during the quick welcome guide.',
        'Grant Display Over Other Apps permission to activate your floating 120Hz HUD.',
      ],
      close: 'Close',
    },
    lightbox: {
      title: 'Interactive UI & Overlay Preview',
      subtitle: 'Test the X-Game Space Black-Hole Singularity launch and switch live between all 5 floating HUD styles.',
      tabBlackHole: 'X-Game Space Intro',
      tabOverlays: '5 Overlay HUDs',
      triggerSingularity: 'Trigger Singularity Pulse',
      selectStyle: 'Select HUD Theme',
      styles: [
        {
          id: 'apex',
          name: 'Apex Holo',
          tag: 'Clean Mint Glass',
          fps: '120 FPS',
          ping: '18 ms',
          temp: '36.2°C',
          ram: '42%',
        },
        {
          id: 'redmagic',
          name: 'RedMagic Cyber',
          tag: 'Angular Esports Dock',
          fps: '120 FPS',
          ping: '16 ms',
          temp: '35.8°C',
          ram: '39%',
        },
        {
          id: 'minimal',
          name: 'Minimal Pill',
          tag: 'Compact Top Corner',
          fps: '119 FPS',
          ping: '19 ms',
          temp: '36.5°C',
          ram: '44%',
        },
        {
          id: 'tactical',
          name: 'Esports Tactical',
          tag: 'Reticle + Telemetry',
          fps: '120 FPS',
          ping: '17 ms',
          temp: '36.0°C',
          ram: '41%',
        },
        {
          id: 'stealth',
          name: 'Stealth Edge',
          tag: 'Low-Opacity Bar',
          fps: '120 FPS',
          ping: '18 ms',
          temp: '36.1°C',
          ram: '40%',
        },
      ],
      close: 'Close Preview',
    },
    footer: {
      tagline: 'Clean Mint & White Anime Gaming Launcher · Built for Root-Free 120Hz Mobile Performance.',
      copyright: '© 2026 Turbo X Game Space. Root-Free Android Utility.',
      links: {
        features: 'Features',
        changelog: 'Changelog',
        safety: 'Safety & FAQ',
        download: 'Download APK',
      },
    },
  },
  my: {
    brandName: 'Turbo X Game Space',
    nav: {
      home: 'ပင်မ',
      features: 'လုပ်ဆောင်ချက်',
      changelog: 'ဗားရှင်းမှတ်တမ်း',
      safetyFaq: 'လုံခြုံရေးနှင့်မေးခွန်း',
      downloadBtn: 'APK ဒေါင်းမည်',
    },
    hero: {
      kicker: 'Turbo X Game Space · ဗားရှင်း v1.2 Stable',
      headline: '120Hz FPS အပြည့်နှင့် Lag ကင်းသော Anime ဂိမ်းစွမ်းအား။',
      summary:
        'Root မလိုဘဲ Android ဖုန်းများတွင် Frame Rate တည်ငြိမ်စေပြီး Pro Overlay HUD ၅ မျိုးနှင့် Deep Phone Booster Plugin ၅ ခုပါဝင်သော ဂိမ်းမြှင့်တင်ရေးအက်ပ်။',
      ctaDownload: 'v1.2 APK ဒေါင်းလုဒ်ဆွဲမည်',
      ctaPreview: 'HUD များကြည့်မည်',
      metaLine: 'v1.2.0 · 18.4 MB · Android 8.0–16 · Root မလိုပါ',
      mascotCaption: '120Hz အဆင်သင့် · v1.2',
      slides: [
        {
          id: 'engine',
          title: '120Hz Anti-Drop အင်ဂျင်',
          desc: '5v5 Teamfight များအတွင်း Screen Refresh Rate နှင့် Frame Rate ကို မကျအောင် ထိန်းပေးသည်။',
          metric: '99.4% Frame တည်ငြိမ်မှု',
        },
        {
          id: 'overlays',
          title: 'Pro Overlay HUD ၅ မျိုး',
          desc: 'Apex Holo, RedMagic Cyber, Tactical Esports နှင့် Stealth HUD များကို စိတ်ကြိုက်ပြောင်းနိုင်သည်။',
          metric: 'တိုက်ရိုက် HUD ဒီဇိုင်း ၅ မျိုး',
        },
        {
          id: 'plugins',
          title: 'Deep Booster Plugin ၅ ခု',
          desc: 'Root မလိုဘဲ RAM ရှင်းလင်းခြင်း၊ Cache ဖျက်ခြင်း၊ Ping ထိန်းခြင်းနှင့် အပူချိန်လျှော့ချခြင်းများ လုပ်ဆောင်ပေးသည်။',
          metric: 'စုစုပေါင်း Plugin ၁၁ ခု',
        },
      ],
    },
    bento: {
      showcaseHeader: 'UI ပြကွက်များ',
      viewMore: 'အသေးစိတ်ကြည့်ရန်',
      blackHoleTitle: 'X-Game Space အဖွင့်',
      blackHoleSub: 'Black-Hole Singularity အထူးပြုလုပ်ချက်',
      apexHoloTitle: 'Apex Holo Overlay',
      apexHoloSub: 'တိုက်ရိုက် FPS · Ping · Aim ချိန်မှတ်',
      tagsHeader: 'ဂိမ်းအလိုက် Optimization Tag များ',
      activePresetLabel: 'ရွေးချယ်ထားသော Preset',
      fpsLabel: 'ရည်မှန်း FPS',
      overlayLabel: 'Overlay ဒီဇိုင်း',
      pluginLabel: 'Booster Plugin',
      profiles: [
        {
          id: 'mlbb',
          tag: 'MLBB 120Hz',
          title: 'Mobile Legends: Bang Bang',
          subtitle: 'Lord နှင့် Late-game တိုက်ပွဲများတွင် Frame မကျဘဲ 120Hz အပြည့် ထိန်းထားပေးသည်။',
          fpsTarget: '120 FPS Lock',
          overlayStyle: 'Apex Holo Compact',
          pluginUsed: 'Auto Pre-Game Flush',
          gainLabel: 'Frame ကျဆင်းမှု -42%',
        },
        {
          id: 'pubg',
          tag: 'PUBG ခြေသံ',
          title: 'PUBG Mobile / BGMI',
          subtitle: 'ခြေသံအသံလှိုင်းများကို ကြည်လင်စေပြီး ဂိမ်းအင်တာနက် Packet များကို ဦးစားပေးသည်။',
          fpsTarget: '90–120 FPS',
          overlayStyle: 'RedMagic Cyber HUD',
          pluginUsed: 'Ping Guard + Footstep EQ',
          gainLabel: 'Ping မတည်ငြိမ်မှု -18ms',
        },
        {
          id: 'ff',
          tag: 'Free Fire Aim',
          title: 'Free Fire MAX',
          subtitle: 'တိကျသော Crosshair ချိန်မှတ်နှင့် Touch တုံ့ပြန်မှု မြန်ဆန်စေရန် ပံ့ပိုးပေးသည်။',
          fpsTarget: '90 FPS Ultra',
          overlayStyle: 'Esports Reticle HUD',
          pluginUsed: 'RAM Sweeper Pro',
          gainLabel: 'Touch တုံ့ပြန်မှု +28%',
        },
        {
          id: 'ram',
          tag: 'Deep RAM ရှင်း',
          title: 'နောက်ကွယ် Memory ရှင်းလင်းရေး',
          subtitle: 'ဂိမ်းမစမီ နောက်ကွယ်တွင် Run နေသော မလိုအပ်သည့် App များကို ခေတ္တရပ်တန့်ပေးသည်။',
          fpsTarget: 'ဂိမ်းအားလုံး',
          overlayStyle: 'Minimal FPS Pill',
          pluginUsed: 'Cache & Storage Cleaner',
          gainLabel: '+1.6 GB RAM လွတ်မြောက်',
        },
        {
          id: 'thermal',
          tag: 'အပူထိန်းစနစ်',
          title: 'ဖုန်းအပူချိန် ထိန်းညှိစနစ်',
          subtitle: 'ဘက်ထရီအပူချိန် မြင့်တက်လာပါက အလိုအလျောက် Thermal Flush ပြုလုပ်ပေးသည်။',
          fpsTarget: '60–90 FPS တည်ငြိမ်',
          overlayStyle: 'Stealth Edge Monitor',
          pluginUsed: 'Thermal Auto-Flush',
          gainLabel: 'အပူချိန် -3.4°C လျော့ကျ',
        },
      ],
      chibiPluginsTitle: 'Plugin ၁၁ ခု အသင့်ရှိ',
      chibiPluginsSub: 'Deep Booster ၅ ခု + Pro Tool ၆ ခု',
      chibiGuideTitle: 'ဘာသာစကား ၂ မျိုးလမ်းညွှန်',
      chibiGuideSub: 'EN & မြန်မာ Spotlight လမ်းညွှန်',
      pillars: [
        {
          num: '01',
          title: '120Hz / 144Hz Lock အင်ဂျင်',
          desc: 'တိုက်ပွဲပြင်းထန်ချိန်တွင်ပင် ဖန်သားပြင် Refresh Rate ကို မကျဆင်းအောင် ထိန်းသိမ်းပေးသည်။',
        },
        {
          num: '02',
          title: 'Deep Phone Booster ၅ မျိုး',
          desc: 'RAM Sweeper, Cache Cleaner, Auto Pre-Game Flush, Ping Guard နှင့် Thermal Auto-Flush တို့ ပါဝင်သည်။',
        },
        {
          num: '03',
          title: 'Root မလို · Account လုံခြုံ',
          desc: 'Android မူလ API များကိုသာ အသုံးပြုထားသဖြင့် ဂိမ်းဖိုင်များကို လုံးဝပြင်ဆင်ခြင်းမရှိပါ။',
        },
      ],
    },
    gacha: {
      sectionKicker: 'v1.2 အဓိကနည်းပညာများ',
      sectionTitle: 'Turbo X Core အင်ဂျင် ၆ မျိုးကို လေ့လာပါ',
      sectionDesc: 'Holographic ကတ်များပေါ်သို့ Mouse တင်၍ စောင်းကြည့်နိုင်ပြီး နှိပ်၍ အသေးစိတ်အချက်အလက်များ ကြည့်နိုင်သည်။',
      inspectPrompt: 'အသေးစိတ်ကြည့်ရန်',
      closeDrawer: 'ပိတ်မည်',
      cards: [
        {
          id: 'xgamespace',
          code: '01',
          rarity: 'အထူး Launcher',
          title: 'X-Game Space',
          shortDesc: 'Black-Hole Singularity အဖွင့် Animation နှင့် ဂိမ်းဖွင့်တိုင်း အလိုအလျောက် Boost စနစ်။',
          accentColor: 'mint',
          specs: [
            { label: 'အဖွင့်စနစ်', value: 'Singularity Core v2' },
            { label: 'ဂိမ်းရှာဖွေမှု', value: 'Auto-Detect APK' },
            { label: 'Boost ကြာချိန်', value: '450ms အောက်' },
          ],
          highlights: [
            'စိတ်ကြိုက် Anime Banner များဖြင့် ဂိမ်းစာရင်းပြသမှု',
            'ဂိမ်းဖွင့်လိုက်သည်နှင့် Auto Pre-Game Flush လုပ်ဆောင်မှု',
            'Android Photo Picker ဖြင့် ပုံများ လုံခြုံစွာရွေးချယ်နိုင်မှု',
          ],
        },
        {
          id: 'overlays',
          code: '02',
          rarity: 'Floating HUDs',
          title: 'Overlay ဒီဇိုင်း ၅ မျိုး',
          shortDesc: 'Apex Holo, RedMagic Cyber, Minimal Pill, Esports Tactical နှင့် Stealth Edge များ ပြောင်းသုံးနိုင်သည်။',
          accentColor: 'sky',
          specs: [
            { label: 'HUD ဒီဇိုင်း', value: '၅ မျိုး ရွေးချယ်နိုင်' },
            { label: 'Overlay API', value: 'SYSTEM_ALERT_WINDOW' },
            { label: 'ရွှေ့ပြောင်းမှု', value: 'Magnetic Edge Snap' },
          ],
          highlights: [
            'ကြည်လင်သပ်ရပ်သော Apex Holo Mint Telemetry ဘား',
            'Esports စတိုင် RedMagic Cyber Control Dock',
            'တိုက်ရိုက် FPS, ဘက်ထရီအပူချိန်, RAM % နှင့် Ping ပြသမှု',
          ],
        },
        {
          id: 'boosters',
          code: '03',
          rarity: 'Deep Plugins',
          title: 'Deep Booster Plugin ၅ ခု',
          shortDesc: 'Root မလိုဘဲ RAM ရှင်းလင်းခြင်း၊ Storage ရှင်းခြင်း၊ Ping ထိန်းခြင်းနှင့် အပူလျှော့ချခြင်းများ။',
          accentColor: 'coral',
          specs: [
            { label: 'ပါဝင်သည့် Module', value: 'Deep Booster ၅ ခု' },
            { label: 'Root လိုအပ်ချက်', value: 'မလိုအပ်ပါ' },
            { label: 'ပျမ်းမျှ RAM လွတ်မှု', value: '1.2 – 1.8 GB' },
          ],
          highlights: [
            'ပွဲမစမီ RAM Sweeper & Auto Pre-Game Flush',
            'Scoped Storage ဖြင့် ဘေးကင်းသော Cache Cleaner',
            'Ping Guard DNS စနစ်နှင့် Thermal Auto-Flush',
          ],
        },
        {
          id: 'antidrop',
          code: '04',
          rarity: 'Frame Pacing',
          title: '120Hz Anti-Drop စနစ်',
          shortDesc: 'ဂိမ်းဆော့နေစဉ် Android မှ 60Hz သို့ အလိုအလျောက် လျှော့ချခြင်းကို ကာကွယ်ပေးသည်။',
          accentColor: 'mint',
          specs: [
            { label: 'Refresh Rate', value: '60 / 90 / 120 / 144 Hz' },
            { label: 'Frame တည်ငြိမ်မှု', value: '< 1.2 ms jitter' },
            { label: 'Android ဗားရှင်း', value: 'Android 8.0 မှ 16 အထိ' },
          ],
          highlights: [
            'ဂိမ်းတစ်ခုချင်းစီအတွက် Refresh Rate သတ်မှတ်နိုင်မှု',
            'Floating HUD တွင် Frame ကျဆင်းမှု သတိပေးချက်',
            'ဂိမ်းမဆော့ချိန်တွင် ဘက်ထရီအပို မကုန်စေခြင်း',
          ],
        },
        {
          id: 'audioaim',
          code: '05',
          rarity: 'Combat Tools',
          title: 'Pro အသံနှင့် Aim ချိန်မှတ်',
          shortDesc: 'Overlay အတွင်းမှ ချိန်မှတ် Crosshair နှင့် ခြေသံကြည်လင်စေသော Audio Preset ကို ဖွင့်နိုင်သည်။',
          accentColor: 'coral',
          specs: [
            { label: 'Crosshair ပုံစံ', value: 'တိကျသောပုံစံ ၆ မျိုး' },
            { label: 'Audio EQ', value: 'Footstep Clarity Preset' },
            { label: 'Touch နှောင့်နှေးမှု', value: '0 ms (Touch Pass-Through)' },
          ],
          highlights: [
            'ချိန်မှတ်အရောင်၊ အရွယ်အစားနှင့် အလင်းအမှောင် ချိန်ညှိနိုင်မှု',
            'Touch Pass-Through ကြောင့် လက်ထိတွေ့မှုကို မနှောင့်ယှက်ခြင်း',
            'DND နှင့် Brightness Lock အမြန်ခလုတ်များ',
          ],
        },
        {
          id: 'tutorials',
          code: '06',
          rarity: 'လမ်းညွှန်စနစ်',
          title: 'မြန်မာ / EN လမ်းညွှန်စနစ်',
          shortDesc: 'စက္ကန့် ၃၀ အတွင်း Permission များကို အလွယ်တကူ ချိန်ညှိနိုင်ရန် Spotlight လမ်းညွှန်ပါဝင်သည်။',
          accentColor: 'sky',
          specs: [
            { label: 'ဘာသာစကား', value: 'English နှင့် မြန်မာ' },
            { label: 'ပြင်ဆင်ချိန်', value: '၂၅ စက္ကန့်ခန့်' },
            { label: 'လမ်းညွှန်ပုံစံ', value: 'Live Spotlight Coachmarks' },
          ],
          highlights: [
            'Overlay နှင့် Usage Access ခွင့်ပြုချက် အဆင့်ဆင့်ပြသမှု',
            'App အတွင်း ဘာသာစကား ချက်ချင်းပြောင်းလဲနိုင်မှု',
            'Plugin တစ်ခုချင်းစီအတွက် ရှင်းလင်းသော အညွှန်းများ',
          ],
        },
      ],
    },
    timeline: {
      sectionKicker: 'ဗားရှင်းသမိုင်းကြောင်း',
      sectionTitle: 'Turbo X အပိုင်းလိုက် Update မှတ်တမ်း',
      sectionDesc: 'သာမန် Telemetry Monitor မှ ပြီးပြည့်စုံသော Anime Gaming Suite အဖြစ် တိုးတက်လာပုံ အဆင့်ဆင့်။',
      latestLabel: 'နောက်ဆုံးထွက်',
      episodes: [
        {
          ep: 'EP 01',
          version: 'v1.0 အခြေခံတည်ဆောက်မှု',
          dateLabel: 'စတင်ခြင်းအပိုင်း',
          title: 'တိုက်ရိုက် Hardware Telemetry နှင့် Floating Service',
          summary:
            'တိကျသော တိုက်ရိုက် FPS, CPU အပူချိန်နှင့် RAM အသုံးပြုမှုများကို Floating Overlay ဖြင့် စတင်မိတ်ဆက်ခဲ့သည်။',
          highlights: [
            'Android Hardware Sensor အချက်အလက်အစစ်များ ပြသမှု',
            'မြန်ဆန်သော App Launcher Dock',
            'Touch Pass-Through Floating Window နည်းပညာ',
          ],
        },
        {
          ep: 'EP 02',
          version: 'v1.1 X-Game Space & Overlay ၅ မျိုး',
          dateLabel: 'ဒီဇိုင်းအပိုင်း',
          title: 'Black-Hole Singularity အဖွင့်နှင့် 120Hz Lock',
          summary:
            'Black-Hole Singularity ဂိမ်းအဖွင့် Animation နှင့်အတူ Apex Holo နှင့် RedMagic Cyber HUD ၅ မျိုးကို ထည့်သွင်းခဲ့သည်။',
          highlights: [
            'X-Game Space Black-Hole Singularity အထူးပြုလုပ်ချက်',
            'Apex Holo & RedMagic Cyber HUD ဒီဇိုင်းများ',
            'ဂိမ်းအလိုက် 120Hz Refresh Rate ထိန်းချုပ်မှု',
          ],
        },
        {
          ep: 'EP 03',
          version: 'v1.2 Plugins Hub & Deep Boosters',
          dateLabel: 'လက်ရှိအပိုင်း',
          title: 'မြန်မာ/EN Spotlight လမ်းညွှန်နှင့် Deep Booster ၅ ခု',
          summary:
            'Turbo Plugins Hub, ဘာသာစကား ၂ မျိုး Spotlight လမ်းညွှန်နှင့် Root မလိုသော Deep Phone Booster ၅ ခု ပါဝင်လာသည်။',
          highlights: [
            'Deep Booster ၅ ခု (RAM Sweeper, Cache Cleaner, Pre-Game Flush, Ping Guard, Thermal Flush)',
            'English / မြန်မာ Spotlight လမ်းညွှန်စနစ်',
            'Android 16 Scoped Storage & Photo Picker လုံခြုံရေးစနစ်',
          ],
          isLatest: true,
        },
      ],
    },
    safetyFaq: {
      sectionKicker: 'ယုံကြည်စိတ်ချရမှုနှင့် မေးခွန်းများ',
      sectionTitle: 'Account လုံခြုံရေးနှင့် အမေးများသောမေးခွန်းများ',
      scannerTitle: 'Hex-Shield လုံခြုံရေးစစ်ဆေးစက်',
      scannerDesc:
        'Turbo X သည် သင့်ဖုန်းနှင့် ဂိမ်း Account ကို မည်သို့ကာကွယ်ပေးထားကြောင်း အောက်ပါခလုတ်ကို နှိပ်၍ စစ်ဆေးကြည့်ပါ။',
      runScanBtn: 'တိုက်ရိုက်လုံခြုံရေးစစ်ဆေးမည်',
      scanningBtn: 'စစ်ဆေးနေပါသည်...',
      verifiedBanner: 'စစ်ဆေးချက် ၄ မျိုးလုံး အောင်မြင်သည် · Ranked ပွဲများအတွက် စိတ်ချရသည်',
      checks: [
        {
          id: 'noroot',
          title: 'Root လုပ်ရန် မလိုအပ်ပါ',
          detail: 'ဖုန်းစနစ်ဖိုင်များကို ပြင်ဆင်ခြင်းမရှိဘဲ သာမန် Android User-Space တွင် ၁၀၀% အလုပ်လုပ်သည်။',
          signature: 'USER_SPACE_ONLY',
        },
        {
          id: 'antiban',
          title: 'ဂိမ်းဖိုင်မထိခိုက် · Ban မထိနိုင်ပါ',
          detail: 'OBB ဖိုင်များ၊ Memory များကို လုံးဝမပြင်ဆင်ပါ။ Overlay နှင့် Cleaner အဖြစ်သာ အလုပ်လုပ်သည်။',
          signature: 'READ_ONLY_HUD',
        },
        {
          id: 'scoped',
          title: 'Android Photo Picker & Scoped Storage လုံခြုံမှု',
          detail: 'ခေတ်မီ Android 13–16 Scoped Storage စနစ်ကိုသာ သုံးထားသဖြင့် မလိုအပ်သော File Permission မတောင်းပါ။',
          signature: 'SCOPED_API_35',
        },
        {
          id: 'sha',
          title: 'SHA-256 စစ်ဆေးပြီး APK ဗားရှင်း',
          detail: 'မူရင်း Signed Release APK ဖြစ်ကြောင်း SHA-256 Checksum ဖြင့် တိုက်ဆိုင်စစ်ဆေးနိုင်သည်။',
          signature: 'SHA256_MATCHED',
        },
      ],
      faqTitle: 'အမေးများသော မေးခွန်းများ',
      faqs: [
        {
          id: 'ban',
          question: 'MLBB, PUBG, Free Fire Account တွေ Ban ခံရနိုင်သလား?',
          answer:
            'လုံးဝမခံရပါ။ Turbo X သည် ဂိမ်း APK, OBB သို့မဟုတ် Memory များကို ပြင်ဆင်ခြင်းမရှိဘဲ Android Display အလွှာပေါ်တွင်သာ Overlay ပြသပေးခြင်းဖြစ်သည်။',
        },
        {
          id: 'root',
          question: 'Root မဖောက်ထားတဲ့ ဖုန်းတွေမှာ သုံးလို့ရပါသလား?',
          answer:
            'ရပါသည်။ 120Hz Lock, Overlay HUD ၅ မျိုးနှင့် Deep Booster Plugin ၅ ခုလုံးသည် Root မလိုဘဲ Android 8.0 မှ 16 အထိ အလုပ်လုပ်ပါသည်။',
        },
        {
          id: 'install',
          question: 'APK ကို ဘယ်လိုထည့်သွင်းပြီး Overlay ဖွင့်ရမလဲ?',
          answer:
            'v1.2 APK ကို ဒေါင်းလုဒ်ဆွဲ၍ Install လုပ်ပါ။ ထို့နောက် App ထဲရှိ Spotlight လမ်းညွှန်အတိုင်း Display over other apps နှင့် Usage Access ကို ခွင့်ပြုပေးရုံပါပဲ။',
        },
        {
          id: 'plugins',
          question: 'Deep Booster Plugin ၅ ခုက ဘာတွေကို ရှင်းပေးတာလဲ?',
          answer:
            'မလိုအပ်သော App Cache များကို ရှင်းခြင်း၊ ဂိမ်းမစမီ Background App များကို ရပ်တန့်ခြင်း (Pre-Game Flush)၊ DNS Ping ထိန်းခြင်းနှင့် ဖုန်းအပူချိန်လျှော့ချခြင်းတို့ကို လုပ်ဆောင်ပေးသည်။',
        },
        {
          id: 'free',
          question: 'Turbo X Game Space v1.2 ကို အခမဲ့သုံးနိုင်ပါသလား?',
          answer:
            'ဟုတ်ကဲ့၊ Overlay HUD ၅ မျိုးလုံး၊ X-Game Space နှင့် Deep Booster Plugin များအားလုံးကို အခမဲ့ ဒေါင်းလုဒ်ဆွဲ၍ အသုံးပြုနိုင်ပါသည်။',
        },
      ],
    },
    downloadModal: {
      title: 'Turbo X Game Space ဒေါင်းလုဒ်',
      subtitle: 'တရားဝင် v1.2.0 Universal Signed APK',
      fileLabel: 'ဖိုင်အမည်',
      sizeLabel: 'ဖိုင်အရွယ်အစား',
      androidLabel: 'သုံးနိုင်သည့်ဖုန်း',
      shaLabel: 'SHA-256 စစ်ဆေးကုဒ်',
      copySha: 'SHA-256 ကူးယူမည်',
      copiedSha: 'ကူးယူပြီးပါပြီ!',
      startDownload: 'စစ်ဆေးပြီး APK ဒေါင်းလုဒ်စမည်',
      downloading: 'Checksum စစ်ဆေးပြီး APK ပြင်ဆင်နေသည်...',
      readyTitle: 'APK စစ်ဆေးပြီး အဆင်သင့်ဖြစ်ပါပြီ',
      readyDesc: 'TurboX_GameSpace_v1.2.0_universal.apk ဖိုင်ကို ဒေါင်းလုဒ်စတင်နေပါပြီ။',
      downloadAgain: 'ထပ်မံဒေါင်းလုဒ်ဆွဲမည်',
      installTitle: 'အမြန်ထည့်သွင်းနည်း ၃ ဆင့်',
      steps: [
        'ဒေါင်းလုဒ်ပြီးသော APK ဖိုင်ကို နှိပ်ပြီး Browser အတွက် "Install unknown apps" ကို ခွင့်ပြုပါ။',
        'Turbo X Game Space ကို ဖွင့်ပြီး ကြိုဆိုလမ်းညွှန်တွင် မြန်မာ သို့မဟုတ် English ကို ရွေးချယ်ပါ။',
        '120Hz Floating HUD ကို အသုံးပြုရန် Display Over Other Apps ခွင့်ပြုချက်ပေးပါ။',
      ],
      close: 'ပိတ်မည်',
    },
    lightbox: {
      title: 'UI နှင့် Overlay တိုက်ရိုက်စမ်းသပ်ခန်း',
      subtitle: 'X-Game Space Black-Hole အဖွင့်နှင့် Floating HUD ၅ မျိုးကို ဤနေရာတွင် စမ်းသပ်ကြည့်နိုင်သည်။',
      tabBlackHole: 'X-Game Space အဖွင့်',
      tabOverlays: 'Overlay HUD ၅ မျိုး',
      triggerSingularity: 'Singularity Pulse စမ်းမည်',
      selectStyle: 'HUD ဒီဇိုင်းရွေးပါ',
      styles: [
        {
          id: 'apex',
          name: 'Apex Holo',
          tag: 'Clean Mint Glass',
          fps: '120 FPS',
          ping: '18 ms',
          temp: '36.2°C',
          ram: '42%',
        },
        {
          id: 'redmagic',
          name: 'RedMagic Cyber',
          tag: 'Angular Esports Dock',
          fps: '120 FPS',
          ping: '16 ms',
          temp: '35.8°C',
          ram: '39%',
        },
        {
          id: 'minimal',
          name: 'Minimal Pill',
          tag: 'Compact Top Corner',
          fps: '119 FPS',
          ping: '19 ms',
          temp: '36.5°C',
          ram: '44%',
        },
        {
          id: 'tactical',
          name: 'Esports Tactical',
          tag: 'Reticle + Telemetry',
          fps: '120 FPS',
          ping: '17 ms',
          temp: '36.0°C',
          ram: '41%',
        },
        {
          id: 'stealth',
          name: 'Stealth Edge',
          tag: 'Low-Opacity Bar',
          fps: '120 FPS',
          ping: '18 ms',
          temp: '36.1°C',
          ram: '40%',
        },
      ],
      close: 'ပိတ်မည်',
    },
    footer: {
      tagline: 'Clean Mint & White Anime Gaming Launcher · Root မလိုသော 120Hz Android စွမ်းဆောင်ရည်။',
      copyright: '© 2026 Turbo X Game Space. Root-Free Android Utility.',
      links: {
        features: 'လုပ်ဆောင်ချက်',
        changelog: 'ဗားရှင်းမှတ်တမ်း',
        safety: 'လုံခြုံရေးနှင့်မေးခွန်း',
        download: 'APK ဒေါင်းမည်',
      },
    },
  },
};
