import { DetailedSetupGuide, DeviceCategoryType, DownloaderCodeItem, RemoteShortcut } from '../types';
import iconFirestick from '../assets/images/icon_firestick_1787476358147.jpg';
import iconAndroidTv from '../assets/images/icon_android_tv_1787476370749.jpg';
import iconSmartTv from '../assets/images/icon_smart_tv_1787476382793.jpg';
import iconAppleTv from '../assets/images/icon_apple_tv_1787476424752.jpg';
import iconFormulerMag from '../assets/images/icon_formuler_mag_1787476437549.jpg';
import iconPcWeb from '../assets/images/icon_pc_web_1787476451743.jpg';
import iconTivimate from '../assets/images/icon_tivimate_1787476396203.jpg';
import iconSmarters from '../assets/images/icon_smarters_1787476408474.jpg';
import {
  CBR_TV_OFFICIAL_GUIDE,
  CBR_TV_OFFICIAL_GUIDE_ANDROID,
  CBR_TV_OFFICIAL_GUIDE_FIRESTICK,
  CBR_TV_OFFICIAL_GUIDE_DESKTOP,
  CBR_TV_DESKTOP_DOWNLOADS,
  img01 as iconCbrTv
} from './cbrTvData';

export {
  iconFirestick,
  iconAndroidTv,
  iconSmartTv,
  iconAppleTv,
  iconFormulerMag,
  iconPcWeb,
  iconTivimate,
  iconSmarters,
  iconCbrTv,
  CBR_TV_DESKTOP_DOWNLOADS,
  CBR_TV_OFFICIAL_GUIDE_DESKTOP
};

export interface DeviceCategoryMeta {
  id: DeviceCategoryType;
  name: string;
  shortName: string;
  tagline: string;
  iconName: string;
  imageUrl: string;
  badge: string;
  devices: string[];
  recommendedPlayerSlug: string;
}

export interface IspOptimizationGuide {
  ispName: string;
  routerModel: string;
  blockingFeature: string;
  howToDisable: string;
  recommendedDns: string;
  impactLevel: 'High' | 'Medium' | 'Critical';
}

export const UK_ISP_OPTIMIZATIONS: IspOptimizationGuide[] = [
  {
    ispName: 'BT Broadband & EE',
    routerModel: 'BT Smart Hub 2 / EE Smart Hub Plus',
    blockingFeature: 'BT Web Protect & Parental Controls',
    howToDisable: 'Log in to My BT account > Settings > Broadband > Web Protect > Turn OFF. Also change DNS to 1.1.1.1.',
    recommendedDns: '1.1.1.1 (Cloudflare) / 8.8.8.8 (Google)',
    impactLevel: 'High'
  },
  {
    ispName: 'Sky Broadband',
    routerModel: 'Sky Hub / Sky Max Hub',
    blockingFeature: 'Sky Broadband Shield (Age Rating 18)',
    howToDisable: 'Log in to Sky.com > Broadband & Talk > Broadband Shield > Select "18" or "Disabled" entirely.',
    recommendedDns: '1.1.1.1 / 1.0.0.1',
    impactLevel: 'Critical'
  },
  {
    ispName: 'Virgin Media',
    routerModel: 'Hub 3, Hub 4 & Hub 5 (Gig1)',
    blockingFeature: 'Web Safe (Virus Safe & Child Safe)',
    howToDisable: 'Log in to My Virgin Media > Account Settings > Online Security > Web Safe > Disable both Virus Safe & Child Safe.',
    recommendedDns: '8.8.8.8 / 1.1.1.1',
    impactLevel: 'High'
  },
  {
    ispName: 'TalkTalk',
    routerModel: 'Wi-Fi Hub / Amazon eero 6',
    blockingFeature: 'HomeSafe (Scam Protection & Kids Safe)',
    howToDisable: 'Log in to TalkTalk My Account > Security Settings > HomeSafe > Turn OFF Scam Protection & Kids Safe.',
    recommendedDns: '1.1.1.1 / 8.8.4.4',
    impactLevel: 'High'
  },
  {
    ispName: 'Vodafone',
    routerModel: 'Vodafone Wi-Fi Hub / Ultra Hub',
    blockingFeature: 'Secure Net Filter',
    howToDisable: 'Log in to My Vodafone App > Services > Secure Net > Toggle to Deactivate.',
    recommendedDns: '1.1.1.1 / 8.8.8.8',
    impactLevel: 'Medium'
  }
];

export const DOWNLOADER_SHORTCODES_VAULT: DownloaderCodeItem[] = [
  {
    code: '2130837',
    name: 'CBR TV (Our Official App)',
    device: 'FireStick / Android TV / Google TV / Shield',
    version: 'v1.0.39 Official (Boss Engine)',
    badge: '⭐ Official App',
    directUrl: 'https://streamuk.vip/cbr-tv.apk',
    category: 'Official',
    iconUrl: iconCbrTv
  },
  {
    code: '272483',
    name: 'TiviMate IPTV Player Pro',
    device: 'FireStick / Android TV',
    version: 'v5.1.0 Premium',
    badge: '#1 Rated UI',
    directUrl: 'https://tivimate.com/apk',
    category: 'EPG Kings',
    iconUrl: iconTivimate
  },
  {
    code: '80198',
    name: 'IPTV Smarters Pro',
    device: 'Fire TV / Android',
    version: 'v4.0.2 Official',
    badge: 'Worldwide Favorite',
    directUrl: 'https://www.iptvsmarters.com/smarters.apk',
    category: 'Classic',
    iconUrl: iconSmarters
  },
  {
    code: '82375',
    name: 'iMPlayer TV IPTV',
    device: 'FireStick / Google TV / Android',
    version: 'v3.5.2 Pro',
    badge: 'Multi-Screen Beast',
    directUrl: 'https://implayer.tv/d',
    category: 'EPG Kings',
    iconUrl: iconTivimate
  },
  {
    code: '537992',
    name: 'XCIPTV Player',
    device: 'Fire TV / Android Box',
    version: 'v702 OTT Edition',
    badge: 'VOD & Series',
    directUrl: 'https://xciptv.com',
    category: 'Classic',
    iconUrl: iconAndroidTv
  },
  {
    code: '28907',
    name: 'OTT Navigator IPTV',
    device: 'Android TV & Fire TV',
    version: 'v1.7.1.4 Pro',
    badge: 'Advanced Codecs',
    directUrl: 'https://ottnavigator.com',
    category: 'Tools',
    iconUrl: iconAndroidTv
  },
  {
    code: '834339',
    name: 'IBO Player Pro 4K',
    device: 'Fire TV & Android',
    version: 'v4.2 Pro 4K',
    badge: 'Fast Zapping',
    directUrl: 'https://iboplayer.pro',
    category: 'Classic',
    iconUrl: iconSmartTv
  },
  {
    code: '852157',
    name: 'Smart One IPTV',
    device: 'Fire TV & Android TV',
    version: 'v2.8.4',
    badge: 'Portal Engine',
    directUrl: 'https://smartone-iptv.com',
    category: 'Tools',
    iconUrl: iconSmartTv
  }
];

export const DEVICE_CATEGORIES: DeviceCategoryMeta[] = [
  {
    id: 'firestick',
    name: 'Amazon FireStick & Fire TV',
    shortName: 'FireStick',
    tagline: 'FireStick 4K Max, Fire TV Cube & Smart TVs',
    iconName: 'Flame',
    imageUrl: iconFirestick,
    badge: '⭐ Official App Available',
    devices: ['FireStick 4K Max (Gen 2)', 'FireStick 4K', 'Fire TV Cube', 'Fire TV 4K Select', 'Fire TV Smart TVs'],
    recommendedPlayerSlug: 'cbr-tv',
  },
  {
    id: 'android-tv',
    name: 'Android TV, Google TV & Shield',
    shortName: 'Android TV',
    tagline: 'Nvidia Shield, Chromecast, Xiaomi & Sony',
    iconName: 'Smartphone',
    imageUrl: iconAndroidTv,
    badge: '⭐ Official App Available',
    devices: ['Nvidia Shield TV Pro', 'Chromecast with Google TV (4K)', 'Sony Bravia Google TV', 'Xiaomi Mi Box S 4K', 'Mecool / Strong Boxes'],
    recommendedPlayerSlug: 'cbr-tv',
  },
  {
    id: 'apple',
    name: 'Apple TV 4K, iPhone & iPad',
    shortName: 'Apple iOS & TV',
    tagline: 'Apple TV 4K (2024-2026), iPhone & iPad',
    iconName: 'Apple',
    imageUrl: iconAppleTv,
    badge: 'Dolby Vision',
    devices: ['Apple TV 4K (Wi-Fi + Ethernet)', 'iPhone 16 / 15 / 14 Pro', 'iPad Pro M4 / Air', 'MacBook & iMac (M1/M2/M3)'],
    recommendedPlayerSlug: 'apple-tv-iptvx',
  },
  {
    id: 'smart-tv',
    name: 'Smart TV (Samsung & LG webOS)',
    shortName: 'Smart TV',
    tagline: 'Samsung Tizen, LG webOS, Hisense & Philips',
    iconName: 'Tv',
    imageUrl: iconSmartTv,
    badge: 'No Box Needed',
    devices: ['Samsung QLED & Neo QLED (Tizen)', 'LG OLED & QNED (webOS)', 'Hisense VIDAA OS', 'Philips Titan / Ambilight', 'Panasonic Smart TV'],
    recommendedPlayerSlug: 'smart-tv-ibo-player',
  },
  {
    id: 'formuler-mag',
    name: 'Formuler (MOL3) & MAG Boxes',
    shortName: 'Formuler & MAG',
    tagline: 'Formuler Z11 Pro Max, MAG 524 & Enigma2',
    iconName: 'Cpu',
    imageUrl: iconFormulerMag,
    badge: 'Hardware Portal',
    devices: ['Formuler Z11 Pro Max (MOL3)', 'Formuler Z10 Pro / Z8', 'MAG 524 / 424 / 322 (Infomir)', 'Zgemma / Vu+ Enigma2'],
    recommendedPlayerSlug: 'formuler-mytvonline3',
  },
  {
    id: 'pc-web',
    name: 'Windows PC, Mac & Web Player',
    shortName: 'PC & Web Browser',
    tagline: 'Official CBR TV App, Windows, macOS, Linux & Web',
    iconName: 'Laptop',
    imageUrl: iconPcWeb,
    badge: '⭐ Official App Available',
    devices: ['Windows 11 / 10 PC & Laptop', 'Apple macOS (Apple Silicon & Intel)', 'Linux (Debian / Ubuntu / AppImage)', 'Google Chrome / Edge / Safari'],
    recommendedPlayerSlug: 'cbr-tv-desktop',
  },
];

export const ALL_SETUP_GUIDES: DetailedSetupGuide[] = [
  // 0. Official App - CBR TV (FireStick, Android TV, PC & Web)
  CBR_TV_OFFICIAL_GUIDE,
  CBR_TV_OFFICIAL_GUIDE_FIRESTICK,
  CBR_TV_OFFICIAL_GUIDE_ANDROID,
  CBR_TV_OFFICIAL_GUIDE_DESKTOP,

  // 1. FireStick - TiviMate 4K
  {
    id: 'guide-firestick-tivimate',
    slug: 'firestick-tivimate',
    title: 'How to Setup TiviMate IPTV Player on Amazon FireStick (4K & EPG)',
    shortTitle: 'TiviMate 4K',
    deviceCategory: 'firestick',
    deviceCategoryLabel: 'Amazon FireStick & Fire TV',
    playerName: 'TiviMate IPTV Player',
    playerType: 'Cable-Style EPG Player',
    icon: 'Tv',
    appLogo: iconTivimate,
    difficulty: 'Easy',
    timeEstimate: '3 Mins',
    rating: 5.0,
    verifiedDate: 'August 2026',
    badge: 'Pro User Favorite',
    popular: true,
    downloaderCode: '272483',
    appUrl: 'https://tivimate.com/apk',
    summary: 'TiviMate is widely regarded as the undisputed king of IPTV players for FireStick and Android. Features a premium cable TV guide layout, multi-screen quad-view (watch 4 live matches simultaneously), instant channel switching, and scheduled DVR recording.',
    targetKeywords: [
      'tivimate firestick setup',
      'tivimate premium apk',
      'downloader code 272483 tivimate',
      'how to unlock tivimate premium features with xtream codes',
      'how to install tivimate fire tv',
      'tivimate xtream codes api setup',
      'tivimate premium 4k iptv'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Open Downloader on FireStick',
        description: 'Launch the Downloader app from your FireStick home screen. Ensure Developer Options > Install Unknown Apps is enabled for Downloader.',
      },
      {
        stepNumber: 2,
        title: 'Enter TiviMate Downloader Code: 272483',
        description: 'Type official shortcode 272483 (or mirror code 278077 / direct URL: https://tivimate.com/apk) into Downloader and click Go.',
        codeOrValue: '272483',
        actionUrl: 'https://tivimate.com/apk',
        tip: 'The official TiviMate installation package will download directly.',
      },
      {
        stepNumber: 3,
        title: 'Install and Launch TiviMate',
        description: 'Click "Install" and then click "Open" once the setup finishes.',
      },
      {
        stepNumber: 4,
        title: 'Add Playlist via Xtream Codes API',
        description: 'Click "Add Playlist" > Select "Xtream Codes". Enter your Server URL (e.g. http://uk-premium.streamdns.me:8080), Username, and Password.',
        tip: 'Enable "Include VOD" toggle switch before pressing Next.',
      },
      {
        stepNumber: 5,
        title: 'Name Your Playlist & Finish',
        description: 'Set playlist name to "StreamUK VIP 4K". Click "Done". TiviMate will index all channels and display the gorgeous 7-day TV guide.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Audio Passthrough',
        value: 'Pass-through (Auto)',
        explanation: 'Enables genuine 5.1 Dolby Digital surround sound to your soundbar or home cinema receiver.',
      },
      {
        setting: 'Channel Change Animation',
        value: 'None / Instant',
        explanation: 'Reduces channel zapping delay to under 0.3 seconds.',
      },
      {
        setting: 'EPG Update on App Start',
        value: 'Enabled',
        explanation: 'Ensures live match schedules are always accurate whenever you turn on your TV.',
      },
    ],
    faqs: [
      {
        q: 'How to unlock TiviMate Premium features with Xtream Codes?',
        a: 'To unlock TiviMate Premium: 1) First add your StreamUK line via Xtream Codes API (enter Server URL: http://uk-premium.streamdns.me:8080 along with your issued username & password). 2) Open TiviMate Settings > Unlock Premium. 3) Log in using your TiviMate account credentials (activated via the TiviMate Companion app on Google Play or via tivimate.com). 4) Once unlocked, all premium features—including 7-day TV catch-up, multi-view (watch up to 9 live sports streams at once), DVR recording to USB/NAS, custom group sorting, and automatic EPG refresh—will activate instantly with your StreamUK stream line!',
      },
      {
        q: 'How do I use Multi-View on TiviMate to watch multiple matches?',
        a: 'While watching any live channel (e.g. Sky Sports Main Event), press and hold the Select / OK button on your FireStick remote, then choose "Multi-view" > "Add Screen". You can add up to 4 concurrent match feeds!',
      },
      {
        q: 'Can I record live TV with TiviMate on FireStick?',
        a: 'Yes, TiviMate supports custom USB storage and SMB network drive recording for live TV and scheduled sporting events.',
      },
    ],
    pros: [
      'Ultra-fast Sky/Virgin-style EPG grid layout',
      'Multi-View quad screen (watch 4 live games at once)',
      'Custom channel reordering, favorites management, and category hiding',
      'Catch-up TV integration with auto-scroll timeline',
    ],
  },

  // 3. FireStick - IPTV Smarters Pro
  {
    id: 'guide-firestick-smarters-pro',
    slug: 'firestick-smarters-pro',
    title: 'How to Install IPTV Smarters Pro 2026 on Amazon FireStick',
    shortTitle: 'IPTV Smarters Pro',
    deviceCategory: 'firestick',
    deviceCategoryLabel: 'Amazon FireStick & Fire TV',
    playerName: 'IPTV Smarters Pro 2026',
    playerType: 'Universal Cross-Platform Player',
    icon: 'Flame',
    appLogo: iconSmarters,
    difficulty: 'Easy',
    timeEstimate: '2 Mins',
    rating: 4.8,
    verifiedDate: 'August 2026',
    badge: 'Popular Classic',
    downloaderCode: '80198',
    appUrl: 'https://www.iptvsmarters.com/smarters.apk',
    summary: 'The world-famous IPTV Smarters Pro delivers a modern, remote-friendly interface for Live TV, Movies, Series, Catch Up, and Radio on Amazon FireStick 4K, 4K Max, and Fire TV Cube—complete with built-in ExoPlayer/VLC switching, 4-digit parental PIN locks, and multi-screen sports streaming.',
    targetKeywords: [
      'iptv smarters pro firestick',
      'downloader code iptv smarters fire tv',
      'how to login iptv smarters xtream codes',
      'smarters pro apk download 2026'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Enable Unknown Sources & Open Downloader on FireStick',
        description: 'On your FireStick home screen go to Settings > My Fire TV > Developer Options and set Apps from Unknown Sources (Install Unknown Apps) to ON for Downloader. Launch Downloader and enter official shortcode 80198.',
        codeOrValue: '80198',
        tip: 'If Developer Options is hidden on newer Fire OS 8 sticks, open My Fire TV > About, select your Fire TV Stick name, and click the center OK button 7 times rapidly.'
      },
      {
        stepNumber: 2,
        title: 'Download & Install IPTV Smarters Pro APK',
        description: 'Wait for Downloader to fetch the official Smarters Pro APK (~35 MB), press Install when the FireOS prompt appears, click Done, and choose Delete on the APK installer file to free storage.',
      },
      {
        stepNumber: 3,
        title: 'Select "Login with Xtream Codes API"',
        description: 'Open IPTV Smarters Pro from Your Apps & Channels, select TV layout (for television screens), accept the disclaimer, and choose "Login with Xtream Codes API" rather than M3U file upload.',
      },
      {
        stepNumber: 4,
        title: 'Enter Your GlobalStreamHub Login Credentials',
        description: 'Enter Any Name (e.g. GlobalStreamHub 4K), your Username, Password, and Server URL exactly as shown in your WhatsApp/Email activation sheet with no trailing spaces.',
        tip: 'Double-check http:// vs https:// and ensure the letter O is not typed instead of zero (0).'
      },
      {
        stepNumber: 5,
        title: 'Load Live Channels, VOD & Configure Stream Format',
        description: 'Click "Add User". Smarters Pro will sync all 18,500+ Live Channels and 65,000+ VOD Movies/Series in under 10 seconds. Open Settings > Stream Format and confirm MPEG-TS (.ts) is active for lowest live sports latency.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Stream Format',
        value: 'MPEG-TS (.ts)',
        explanation: 'Provides sub-second channel zapping and smooth 60FPS live sports playback on FireStick 4K & 4K Max.',
      },
      {
        setting: 'Live TV Player Selection',
        value: 'Hardware Decoder (Native)',
        explanation: 'Offloads HEVC/H.265 4K decoding directly to the FireStick GPU to prevent thermal throttling during 90-minute football matches.',
      },
      {
        setting: 'Auto-Update Channels & EPG',
        value: 'Every 24 Hours on Startup',
        explanation: 'Automatically refreshes Saturday 3pm Premier League, PPV Boxing, and new 4K cinema additions.',
      },
    ],
    faqs: [
      {
        q: 'Why is IPTV Smarters Pro not appearing in the Amazon App Store?',
        a: 'Amazon removed third-party Xtream/M3U apps from the default App Store search, so sideloading via Downloader shortcode 80198 (or installing our official CBR TV app via Downloader code 2130837) takes less than 60 seconds and works identically.',
      },
      {
        q: 'Should I use Xtream Codes API or M3U Playlist URL in Smarters Pro?',
        a: 'Always choose Login with Xtream Codes API. Xtream API loads 18,500+ channels 4x faster, separates Live TV from Movies/Series cleanly, and keeps your 7-day EPG TV guide synchronized.',
      },
      {
        q: 'How do I fix Smarters Pro buffering or "Playback Error" on FireStick?',
        a: 'Open Smarters Settings > Player Settings and switch the Live TV player from Native to VLC/ExoPlayer, confirm Stream Format is set to MPEG-TS, and clear the FireStick app cache inside Settings > Applications > Manage Installed Applications.',
      },
    ],
    pros: [
      'Clean 4-tile dashboard (Live TV, Movies, Series, Catch Up)',
      'Multi-user profile support for family members',
      'Parental control lock with 4-digit PIN for Adult channels',
      'Subtitles and multi-audio language track switching',
    ],
  },

  // 4. FireStick - iMPlayer
  {
    id: 'guide-firestick-implayer',
    slug: 'firestick-implayer',
    title: 'How to Install iMPlayer on Amazon FireStick (DVR & Cloud Sync)',
    shortTitle: 'iMPlayer 4K',
    deviceCategory: 'firestick',
    deviceCategoryLabel: 'Amazon FireStick & Fire TV',
    playerName: 'iMPlayer IPTV',
    playerType: 'Premium Cloud DVR Player',
    icon: 'Radio',
    appLogo: iconTivimate,
    difficulty: 'Easy',
    timeEstimate: '3 Mins',
    rating: 4.8,
    verifiedDate: 'August 2026',
    downloaderCode: '82375',
    appUrl: 'https://implayer.tv/d',
    summary: 'iMPlayer offers a polished cable-box interface for Amazon FireStick 4K, 4K Max, and Fire TV Cube—featuring universal web cloud playlist sync, customizable channel lists, multi-screen sports quad view, and scheduled DVR recording to internal or OTG USB storage.',
    targetKeywords: [
      'implayer firestick setup',
      'downloader code 82375 implayer',
      'how to setup implayer xtream codes'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Download via Official Code 82375',
        description: 'Ensure Unknown Apps is enabled for Downloader inside FireStick Settings > My Fire TV > Developer Options. Open Downloader, type official code 82375 (or implayer.tv/d), and click Go to install iMPlayer.',
        codeOrValue: '82375',
        tip: 'For an ad-free plug-and-play alternative with zero manual server typing, our official CBR TV App uses Downloader code 2130837.'
      },
      {
        stepNumber: 2,
        title: 'Select Playlist Management & Xtream Codes API',
        description: 'Launch iMPlayer, press OK on "Add Playlist", and pick "Xtream Codes". Optionally link your FireStick MAC/Device ID at dashboard.implayer.tv to push edits from your phone or laptop browser.',
      },
      {
        stepNumber: 3,
        title: 'Enter GlobalStreamHub Credentials & Save',
        description: 'Type your Server URL (http://uk-premium.streamdns.me:8080), Username, and Password, verify VOD/Series sync is checked, and click Connect to load the live TV guide.',
      },
      {
        stepNumber: 4,
        title: 'Configure Hardware Decoder & Multi-Screen Sports',
        description: 'Press the Menu key while watching any live match, open Playback Settings, set Video Decoder to Hardware (ExoPlayer), and enable Auto Frame Rate matching for smooth 50fps/60fps broadcasts.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Video Player Engine',
        value: 'ExoPlayer (Hardware Acceleration)',
        explanation: 'Ensures crisp 4K HEVC/H.265 decoding on FireStick 4K Max with minimal battery or CPU heat.',
      },
      {
        setting: 'Cloud Dashboard Sync',
        value: 'Enabled via dashboard.implayer.tv',
        explanation: 'Lets you hide unwanted countries, lock adult categories, and back up favorites across multiple FireSticks remotely.',
      },
      {
        setting: 'Buffer Size',
        value: 'Medium (3 Seconds)',
        explanation: 'Balances instant channel switching with drop-free playback on congested Wi-Fi networks.',
      },
    ],
    faqs: [
      {
        q: 'Can I manage my iMPlayer FireStick playlist from my phone or PC?',
        a: 'Yes! Register a free device link at dashboard.implayer.tv to reorder channel groups, customize EPG logos, and sync backups across all your FireSticks and Android TVs automatically.',
      },
      {
        q: 'Does iMPlayer work on older FireStick Lite or 3rd Gen sticks?',
        a: 'Yes, iMPlayer runs smoothly on FireStick Lite, 3rd Gen, 4K, 4K Max, and Fire TV Cube with Fire OS 6, 7, and 8.',
      },
      {
        q: 'How does iMPlayer compare to CBR TV App (2130837) and TiviMate?',
        a: 'iMPlayer excels at cross-device cloud playlist syncing and multi-view, TiviMate offers the fastest EPG grid zapping, and the official CBR TV app (code 2130837) includes pre-configured Anti-ISP routing.',
      },
    ],
    pros: [
      'Modern dark-glass user interface',
      'Advanced cloud sync management dashboard',
      'Picture-in-picture (PiP) background playback',
    ],
  },

  // 5. Android TV & Nvidia Shield - TiviMate
  {
    id: 'guide-android-tv-tivimate',
    slug: 'android-tv-tivimate',
    title: 'How to Setup TiviMate on Android TV, Google TV & Nvidia Shield',
    shortTitle: 'TiviMate Android TV',
    deviceCategory: 'android-tv',
    deviceCategoryLabel: 'Android TV & Google TV',
    playerName: 'TiviMate IPTV Player',
    playerType: 'Google Play & Sideload',
    icon: 'Smartphone',
    appLogo: iconTivimate,
    difficulty: 'Easy',
    timeEstimate: '2 Mins',
    rating: 5.0,
    verifiedDate: 'August 2026',
    badge: 'Best on Shield & Google TV',
    popular: true,
    appUrl: 'https://play.google.com/store/apps/details?id=ar.tvplayer.tv',
    summary: 'Directly available on the official Google Play Store for Nvidia Shield TV Pro, Google TV Streamer, Chromecast with Google TV, Xiaomi Mi Box, and Sony Bravia TVs. Install in one click and unlock full AI 4K upscaling, multi-view quad screen, and 7-day EPG.',
    targetKeywords: [
      'tivimate android tv setup',
      'nvidia shield iptv setup',
      'chromecast google tv tivimate',
      'best iptv player nvidia shield 4k'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Open Google Play Store on your Android TV or Google TV',
        description: 'Navigate to Apps > Google Play Store on your Nvidia Shield TV Pro, Chromecast with Google TV, Sony Bravia, TCL, or Philips Google TV.',
      },
      {
        stepNumber: 2,
        title: 'Search & Install "TiviMate IPTV Player"',
        description: 'Search for "TiviMate" and click Install directly from the official Google Play Store (no sideloading needed).',
        actionUrl: 'https://play.google.com/store/apps/details?id=ar.tvplayer.tv',
        tip: 'Looking for an app pre-tuned with our Anti-ISP routing? Install the official CBR TV App via Downloader code 2130837.'
      },
      {
        stepNumber: 3,
        title: 'Launch TiviMate & Choose Xtream Codes Login',
        description: 'Open TiviMate, click "Add Playlist", select "Xtream Codes", and choose the input fields using your Android TV remote or Google TV mobile keyboard.',
      },
      {
        stepNumber: 4,
        title: 'Enter Server URL, Username & Password',
        description: 'Input Server URL (http://uk-premium.streamdns.me:8080), Username, and Password. Ensure "Include VOD" is checked so all 65,000+ movies and series appear alongside Live TV.',
      },
      {
        stepNumber: 5,
        title: 'Optimize Shield AI Upscaling & 50Hz/60Hz Refresh Rate',
        description: 'Click Done to load your 7-day TV guide. Inside TiviMate Settings > Playback, enable Audio Passthrough and Auto Frame Rate (AFR) for broadcast-grade live sports motion.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Video Decoder',
        value: 'Hardware (HW+)',
        explanation: 'Enables full utilization of Nvidia Tegra X1+ AI upscaling on Shield TV Pro and MediaTek 4K hardware decoders on Sony/TCL TVs.',
      },
      {
        setting: 'Auto Frame Rate (AFR)',
        value: 'Match Content Frame Rate (50Hz / 60Hz / 24Hz)',
        explanation: 'Eliminates judder and matches exact UK 50Hz Sky/TNT and US 60Hz ESPN/NFL broadcast standards.',
      },
      {
        setting: 'Buffer Size',
        value: 'Normal (or Small on Gigabit Ethernet)',
        explanation: 'Delivers near-instant channel switching under 0.4s across 18,500+ channels.',
      },
    ],
    faqs: [
      {
        q: 'Does TiviMate work natively on Sony Bravia, Philips, and TCL Google TVs?',
        a: 'Yes! Any television running certified Android TV or Google TV OS downloads TiviMate straight from the Google Play Store and runs 4K channels using your existing TV remote.',
      },
      {
        q: 'How do I unlock TiviMate Premium on an Nvidia Shield or Chromecast?',
        a: 'Install the "TiviMate Companion" app on an Android phone or subscribe on tivimate.com, then sign in inside TiviMate Settings > Unlock Premium on your Android TV to enable multi-view, catch-up, and VOD search.',
      },
      {
        q: 'Why does Nvidia Shield Pro give the clearest picture on 1080p/4K streams?',
        a: 'Nvidia Shield Pro pairs TiviMate Hardware Decoding with real-time AI-Enhanced Upscaling, sharpening 1080p 50fps UK football broadcasts to crisp 4K UHD on large OLED panels.',
      },
    ],
    pros: [
      'Official Google Play Store installation with auto-updates',
      'Full integration with Google Assistant voice search',
      'Hardware-accelerated AI 4K upscaling support',
    ],
  },

  // 5. Apple TV 4K - IPTVX
  {
    id: 'guide-apple-tv-iptvx',
    slug: 'apple-tv-iptvx',
    title: 'How to Setup IPTVX on Apple TV 4K (Native Apple UX & Dolby Vision)',
    shortTitle: 'IPTVX Apple TV',
    deviceCategory: 'apple',
    deviceCategoryLabel: 'Apple TV 4K & iOS',
    playerName: 'IPTVX 4K HDR',
    playerType: 'Official Apple App Store',
    icon: 'Tv',
    appLogo: iconAppleTv,
    difficulty: 'Quick',
    timeEstimate: '2 Mins',
    rating: 5.0,
    verifiedDate: 'August 2026',
    badge: 'Apple Design Award Winner',
    popular: true,
    appUrl: 'https://apps.apple.com/app/iptvx/id1451470092',
    summary: 'IPTVX brings the gorgeous, buttery-smooth Apple TV user experience to IPTV. Features native iCloud playlist synchronization across Apple TV 4K, iPhone, iPad, and Mac with full Dolby Vision, HDR10+, Spatial Audio, and Apple TV Siri Remote gesture navigation.',
    targetKeywords: [
      'apple tv 4k iptv setup',
      'iptvx setup apple tv',
      'best iptv player apple tv 4k',
      'how to watch iptv on apple tv 2026'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Open the Apple TV App Store',
        description: 'Turn on your Apple TV 4K (1st, 2nd, or 3rd Gen) and open the official tvOS App Store icon from the home grid.',
      },
      {
        stepNumber: 2,
        title: 'Search & Download "IPTVX"',
        description: 'Search for "IPTVX" in the App Store and click "Get" to download the app directly onto your Apple TV.',
        actionUrl: 'https://apps.apple.com/app/iptvx/id1451470092',
      },
      {
        stepNumber: 3,
        title: 'Add Xtream API Service (Or Paste from iPhone Keyboard)',
        description: 'Launch IPTVX, click "Add Playlist" (+), and select "Xtream Codes API". Accept the iPhone/iPad remote keyboard notification so you can copy-paste credentials in two seconds.',
        tip: 'Using your iPhone Apple TV Remote widget lets you paste long Server URLs and passwords effortlessly without clicking letter-by-letter.'
      },
      {
        stepNumber: 4,
        title: 'Enter Connection Details & Toggle iCloud Sync',
        description: 'Input Playlist Name, Server URL (http://uk-premium.streamdns.me:8080), Username, and Password, then turn on iCloud Sync so your iPhone and Mac receive the exact setup automatically.',
      },
      {
        stepNumber: 5,
        title: 'Enable Match Dynamic Range & Frame Rate in tvOS',
        description: 'Click Save, then open Apple TV Settings > Video and Audio > Match Content and switch Match Frame Rate ON so UK 50Hz football and US 60Hz NFL feeds play with zero micro-stutter.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Video Engine',
        value: 'Native AVPlayer / Metal',
        explanation: 'Provides zero-latency hardware decoding on Apple A12/A15 Bionic chips for 4K 60FPS sports, Dolby Vision, and HDR10+ color depth.',
      },
      {
        setting: 'iCloud Sync',
        value: 'Enabled',
        explanation: 'Automatically synchronizes your favorites, watch history, continue watching, and playlists across all your Apple devices.',
      },
      {
        setting: 'tvOS Match Frame Rate',
        value: 'ON (System Video Settings)',
        explanation: 'Matches HDMI output refresh rate cleanly to 50Hz UK/EU sports and 24p cinema boxsets.',
      },
    ],
    faqs: [
      {
        q: 'Does IPTVX sync my playlist and favorites between Apple TV 4K and iPhone?',
        a: 'Yes! Once logged into the same Apple ID with iCloud Drive enabled, playlists, favorites, and VOD "Continue Watching" timestamps sync automatically across Apple TV, iPhone, iPad, and macOS.',
      },
      {
        q: 'Does Apple TV 4K require a VPN or sideloading for IPTVX?',
        a: 'No sideloading is needed because IPTVX is an official Apple App Store download, and our built-in European/US Equinix CDN routing keeps streams smooth without slowing down your connection.',
      },
      {
        q: 'What makes IPTVX better than free players on tvOS?',
        a: 'IPTVX offers a Netflix-style VOD interface, Apple Top Shelf shortcuts, native Dolby Atmos audio passthrough, and instant Picture-in-Picture multitasking.',
      },
    ],
    pros: [
      'Stunning Apple TV "Top Shelf" home screen integration',
      'Native tvOS swipe gesture navigation with Apple Siri Remote',
      'Instant iCloud sync with iPhone, iPad, and Mac',
      'Full Dolby Vision and Dolby Atmos audio passthrough',
    ],
  },

  // 8. Apple iOS - Smarters Player Lite
  {
    id: 'guide-apple-ios-smarters-lite',
    slug: 'apple-ios-smarters-lite',
    title: 'How to Setup Smarters Player Lite on iPhone, iPad & Mac',
    shortTitle: 'Smarters Lite iOS',
    deviceCategory: 'apple',
    deviceCategoryLabel: 'Apple TV 4K & iOS',
    playerName: 'Smarters Player Lite',
    playerType: 'Official Apple App Store',
    icon: 'Smartphone',
    appLogo: iconSmarters,
    difficulty: 'Quick',
    timeEstimate: '2 Mins',
    rating: 4.8,
    verifiedDate: 'August 2026',
    badge: '100% Free App Store',
    popular: true,
    appUrl: 'https://apps.apple.com/app/smarters-player-lite/id1628995509',
    summary: 'The most popular 100% free player on the Apple iOS & macOS App Store. Optimized for iPhone 15/16/17 Pro, iPad Pro, and Apple Silicon Macs with Picture-in-Picture (PiP) multitasking, AirPlay 2 4K casting, and native background audio playback.',
    targetKeywords: [
      'smarters player lite iphone setup',
      'how to watch iptv on ipad',
      'ios iptv setup app store'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Open Apple App Store on iPhone, iPad, or Mac',
        description: 'Open the official Apple App Store on iOS, iPadOS, or macOS and search for "Smarters Player Lite" (do not install clone apps with paid paywalls).',
        actionUrl: 'https://apps.apple.com/app/smarters-player-lite/id1628995509',
        tip: 'Smarters Player Lite runs natively on iPhone, iPad, and M1/M2/M3/M4 Apple Silicon Macs via the same App Store download.'
      },
      {
        stepNumber: 2,
        title: 'Install & Allow Local Network Permission',
        description: 'Tap Get / Install, launch Smarters Player Lite, and tap Allow when iOS asks for Local Network access so AirPlay 2 TV casting works immediately.',
      },
      {
        stepNumber: 3,
        title: 'Choose "Login with Xtream Codes API"',
        description: 'Accept the Terms of Use and tap "Login with Xtream Codes API" from the welcome screen so Live TV, Movies, Series, and EPG stay organized.',
      },
      {
        stepNumber: 4,
        title: 'Paste Your GlobalStreamHub Credentials',
        description: 'Enter Any Name (e.g. GlobalStreamHub), your Username, Password, and Server URL from your WhatsApp/Email activation message with zero leading or trailing spaces.',
      },
      {
        stepNumber: 5,
        title: 'Tap "Add User" & Configure HLS / Picture-in-Picture',
        description: 'Tap "Add User" to load all 18,500+ channels and 65,000+ VODs. Open Settings > Stream Format and confirm MPEG-TS or HLS is selected, then swipe up anytime to keep watching in a floating PiP window.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Stream Format (iOS / iPadOS)',
        value: 'HLS (.m3u8) or MPEG-TS (.ts)',
        explanation: 'Use MPEG-TS on home Wi-Fi for fastest zapping and switch to HLS on 4G/5G cellular networks for adaptive stability.',
      },
      {
        setting: 'Hardware Decoding',
        value: 'Apple VideoToolbox Enabled',
        explanation: 'Uses the iPhone/iPad Neural & Media engine for 4K HDR playback with dramatically lower battery drain.',
      },
      {
        setting: 'Picture-in-Picture & AirPlay 2',
        value: 'Enabled',
        explanation: 'Allows floating video while answering WhatsApp/iMessage or one-tap casting to any AirPlay-compatible Smart TV.',
      },
    ],
    faqs: [
      {
        q: 'Is Smarters Player Lite free to use on iPhone and iPad?',
        a: 'Yes! Smarters Player Lite is 100% free on the official Apple App Store and supports Live TV, Movies, Series, and EPG with your GlobalStreamHub Xtream Codes login.',
      },
      {
        q: 'Can I cast Smarters Player Lite from my iPhone to a Samsung or LG Smart TV?',
        a: 'Yes! Tap the AirPlay icon inside the Smarters video player to mirror or cast 1080p/4K streams straight to any AirPlay 2 TV or Apple TV box.',
      },
      {
        q: 'Why do channels pause when switching between Wi-Fi and 5G on iPhone?',
        a: 'Switching networks changes your device IP temporarily. Tap the refresh icon on the stream or switch Stream Format to HLS (.m3u8) inside Smarters Settings if you travel on 5G.',
      },
    ],
    pros: [
      'Free download from official Apple App Store (no sideloading required)',
      'Picture-in-Picture (PiP) allows streaming while texting or browsing',
      'AirPlay 2 support to beam 4K video directly to your living room TV',
    ],
  },

  // 9. Apple TV 4K - iMPlayer (tvOS)
  {
    id: 'guide-apple-tv-implayer',
    slug: 'apple-tv-implayer',
    title: 'How to Setup iMPlayer on Apple TV 4K (tvOS) - Cloud Sync & Multi-Screen',
    shortTitle: 'iMPlayer Apple TV',
    deviceCategory: 'apple',
    deviceCategoryLabel: 'Apple TV 4K & iOS',
    playerName: 'iMPlayer IPTV (tvOS)',
    playerType: 'Official Apple App Store & TestFlight',
    icon: 'Radio',
    appLogo: iconAppleTv,
    difficulty: 'Easy',
    timeEstimate: '2 Mins',
    rating: 4.9,
    verifiedDate: 'August 2026',
    badge: 'Cloud Sync & Multi-Screen',
    popular: true,
    appUrl: 'https://apps.apple.com/app/implayer-tv/id1661668853',
    summary: 'iMPlayer for Apple TV (tvOS) delivers the ultimate modern cable set-top box interface to your living room. Featuring multi-screen sports view (watch up to 4 live Premier League matches simultaneously), cloud playlist sync via dashboard.implayer.tv, full Siri remote navigation, and hardware-accelerated 4K 60FPS streams.',
    targetKeywords: [
      'implayer apple tv setup',
      'implayer tvos download',
      'how to install implayer on apple tv 4k',
      'apple tv iptv multi-screen player',
      'implayer dashboard sync apple tv'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Open Apple TV App Store',
        description: 'Turn on your Apple TV 4K, launch the App Store (or TestFlight on tvOS), and search for "iMPlayer IPTV".',
        actionUrl: 'https://apps.apple.com/app/implayer-tv/id1661668853',
        tip: 'Ensure your Apple TV is updated to tvOS 16, 17, or 18 for native AVPlayer hardware acceleration.'
      },
      {
        stepNumber: 2,
        title: 'Install & Launch iMPlayer',
        description: 'Click "Get" or "Install", then open iMPlayer on your Apple TV.',
      },
      {
        stepNumber: 3,
        title: 'Choose "Add Playlist" > "Xtream Codes"',
        description: 'Select "Add Playlist" from the home menu and choose "Xtream Codes API". (You can also manage playlists online via https://dashboard.implayer.tv).',
      },
      {
        stepNumber: 4,
        title: 'Enter StreamUK VIP Credentials',
        description: 'Enter Playlist Name (StreamUK), Server URL (http://uk-premium.streamdns.me:8080), Username, and Password received in your instant activation email.',
      },
      {
        stepNumber: 5,
        title: 'Connect & Enjoy 4K Multi-Screen Sports',
        description: 'Click Connect. Your 24,000+ live channels, 7-day TV guide, and 4K VOD cinema will load instantly. Long-press on any live sports channel to open Multi-Screen quad view!',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Hardware Video Acceleration',
        value: 'Native AVPlayer / Metal',
        explanation: 'Provides zero-latency 60FPS sports playback on Sky Sports 4K UHD, TNT Sports Ultimate, and Premier League with no frame drops.',
      },
      {
        setting: 'Multi-Screen Layout',
        value: '2x2 Quad or 1x3 Side-by-Side',
        explanation: 'Allows simultaneous 4-channel viewing with instant audio focus switching via Siri Remote touch clicks.',
      },
      {
        setting: 'Cloud Sync Dashboard',
        value: 'Connected (dashboard.implayer.tv)',
        explanation: 'Synchronizes your custom channel groups, locked PINs, and favorite lists between Apple TV, iPhone, and Mac.',
      },
    ],
    faqs: [
      {
        q: 'Can I watch 4 live football games at once on Apple TV 4K with iMPlayer?',
        a: 'Yes! iMPlayer’s native multi-screen player allows streaming up to 4 simultaneous live 60FPS feeds on Apple TV 4K. Simply press and hold the center button on your Siri Remote to add another channel to the grid.',
      },
      {
        q: 'How do I synchronize my favorites with my iPhone or Mac?',
        a: 'Create a free account at https://dashboard.implayer.tv, link your Apple TV and iPhone Device IDs, and all your custom categories and favorite channels will sync in real-time over the cloud.',
      },
    ],
    pros: [
      'Multi-screen Quad-view for live 3pm Premier League & Champions League matches',
      'Universal Cloud Sync across Apple TV, iPhone, iPad, and Mac via web dashboard',
      'Siri Remote touch swipe zapping and instant 7-day catchup timeline',
      'Native 4K 60FPS playback with Dolby Digital 5.1 & Atmos audio support',
    ],
  },

  // 10. Apple iOS & Mac - iMPlayer (iOS, iPadOS & macOS)
  {
    id: 'guide-apple-ios-implayer',
    slug: 'apple-ios-implayer',
    title: 'How to Setup iMPlayer on iPhone, iPad & Mac (Apple Silicon M-Series)',
    shortTitle: 'iMPlayer iOS & Mac',
    deviceCategory: 'apple',
    deviceCategoryLabel: 'Apple TV 4K, iOS & Mac',
    playerName: 'iMPlayer IPTV (iOS & macOS)',
    playerType: 'Official Apple App Store',
    icon: 'Smartphone',
    appLogo: iconAppleTv,
    difficulty: 'Quick',
    timeEstimate: '2 Mins',
    rating: 4.9,
    verifiedDate: 'August 2026',
    badge: 'Touch, PiP & Mac Native',
    popular: true,
    appUrl: 'https://apps.apple.com/app/implayer-tv/id1661668853',
    summary: 'Experience the full power of iMPlayer on iPhone, iPad, and Mac (Apple Silicon M1/M2/M3/M4). Featuring Picture-in-Picture (PiP) background streaming, touch gesture volume and brightness controls, AirPlay 2 4K casting, and universal cloud playlist management.',
    targetKeywords: [
      'implayer iphone setup',
      'implayer ipad download',
      'implayer macos apple silicon',
      'how to install implayer on ios',
      'best iptv app for iphone 2026'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Open Apple App Store on iPhone, iPad or Mac',
        description: 'Open the App Store on your iPhone, iPad, or Mac. Search for "iMPlayer IPTV" and tap "Get" to download.',
        actionUrl: 'https://apps.apple.com/app/implayer-tv/id1661668853',
      },
      {
        stepNumber: 2,
        title: 'Launch iMPlayer & Tap "Add Playlist"',
        description: 'Open iMPlayer and select "Add Playlist" from the start screen, then choose "Xtream Codes API".',
      },
      {
        stepNumber: 3,
        title: 'Enter StreamUK VIP Credentials',
        description: 'Input Playlist Name (StreamUK), Server URL (http://uk-premium.streamdns.me:8080), Username, and Password.',
      },
      {
        stepNumber: 4,
        title: 'Connect & Enjoy Picture-in-Picture Streaming',
        description: 'Tap "Connect". Your live TV channels and on-demand movies will load in seconds. Swipe up to multitask while your stream continues in a floating Picture-in-Picture window.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Auto Picture-in-Picture (PiP)',
        value: 'Enabled',
        explanation: 'Allows uninterrupted live sports audio/video in a floating window while browsing WhatsApp, Safari, or social media.',
      },
      {
        setting: 'AirPlay 2 Casting',
        value: 'Ready (4K 60FPS)',
        explanation: 'One-tap casting from your iPhone or iPad directly to any Apple TV or AirPlay 2 smart television.',
      },
      {
        setting: 'Cloud Management',
        value: 'Linked (dashboard.implayer.tv)',
        explanation: 'Synchronizes your custom channel order and favorites across iPhone, iPad, Mac, and Apple TV.',
      },
    ],
    faqs: [
      {
        q: 'Does iMPlayer run natively on Apple Silicon Macs (M1/M2/M3/M4)?',
        a: 'Yes! iMPlayer is fully optimized for Apple Silicon macOS. You can resize the playback window, use keyboard shortcuts, and stream 4K 60FPS sports directly on your MacBook or iMac.',
      },
      {
        q: 'Does iMPlayer support Picture-in-Picture while texting or browsing?',
        a: 'Yes! Simply swipe up on your iPhone or iPad screen and the stream smoothly continues in a resizable floating window anywhere on your screen.',
      },
    ],
    pros: [
      'Official Apple App Store download (no sideloading or expired certificates)',
      'Floating Picture-in-Picture (PiP) allows streaming while multitasking',
      'AirPlay 2 support to beam 4K video directly to any smart TV',
      'Universal Cloud Sync across iPhone, iPad, Mac, and Apple TV',
    ],
  },

  // 9. Smart TV - IBO Player Pro
  {
    id: 'guide-smart-tv-ibo-player',
    slug: 'smart-tv-ibo-player',
    title: 'How to Setup IBO Player Pro on Samsung & LG Smart TV',
    shortTitle: 'IBO Player 4K',
    deviceCategory: 'smart-tv',
    deviceCategoryLabel: 'Smart TV (Samsung & LG)',
    playerName: 'IBO Player Pro 4K',
    playerType: 'Samsung Smart Hub & LG Content Store',
    icon: 'Tv',
    appLogo: iconSmartTv,
    difficulty: 'Easy',
    timeEstimate: '3 Mins',
    rating: 4.9,
    verifiedDate: 'August 2026',
    badge: 'Best for LG OLED & Samsung',
    popular: true,
    appUrl: 'https://iboplayer.com',
    summary: 'IBO Player Pro is the top-rated IPTV application available directly in the Samsung Tizen Smart Hub and LG webOS Content Store. Requires zero extra boxes or cables — stream 4K 60FPS TV directly using your TV remote.',
    targetKeywords: [
      'ibo player setup samsung tv',
      'ibo player lg webos setup',
      'how to install iptv on samsung smart tv without firestick',
      'how to upload m3u to iboplayer.com'
    ],
    loginType: 'mac_portal',
    sampleConfig: {
      portalUrl: 'https://iboplayer.com/device/login',
      macFormat: '00:1A:79:XX:XX:XX',
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Install IBO Player from TV App Store',
        description: 'Open the "LG Content Store" on LG TVs or "Apps / Smart Hub" on Samsung TVs. Search for "IBO Player" and install it.',
      },
      {
        stepNumber: 2,
        title: 'Open IBO Player and Note Device ID & Device Key',
        description: 'Open the app on your TV. On the screen, you will see your unique "Device MAC Address" and "Device Key" (e.g. MAC: 00:1a:79:... & Key: 123456).',
        tip: 'Take a quick photo of your TV screen with your phone.',
      },
      {
        stepNumber: 3,
        title: 'Visit the IBO Player Web Portal on Phone / PC',
        description: 'On your phone or computer, open your browser and go to: https://iboplayer.com/device/login',
        actionUrl: 'https://iboplayer.com/device/login',
      },
      {
        stepNumber: 4,
        title: 'Enter Device MAC & Key, then Click Login',
        description: 'Type your Device MAC and Device Key shown on your TV screen, then click Login.',
      },
      {
        stepNumber: 5,
        title: 'Add Xtream Playlist & Reload TV App',
        description: 'Click "Add XC Playlist". Enter Playlist Name: StreamUK 4K, Server URL, Username, and Password. Click Save. Now restart IBO Player on your Smart TV to stream!',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Player Engine',
        value: 'Internal Hardware Player',
        explanation: 'Enables native 4K 60FPS hardware acceleration on LG α9 AI processors and Samsung Neo Quantum CPUs.',
      },
      {
        setting: 'Aspect Ratio',
        value: 'Original / 16:9',
        explanation: 'Maintains broadcast perfection on all ultra-wide sports feeds.',
      },
    ],
    faqs: [
      {
        q: 'Do I need an external FireStick or Android box for my Samsung or LG TV?',
        a: 'No! With IBO Player Pro, your Samsung or LG Smart TV connects directly over Wi-Fi/Ethernet with full 4K HDR playback and TV remote control.',
      },
    ],
    pros: [
      'Zero external hardware or dongles needed',
      'Operate everything using your original Samsung / LG Magic Remote',
      'Ultra-crisp 4K HDR10 on OLED and QLED panels',
    ],
  },

  // 10. Smart TV - SET IPTV
  {
    id: 'guide-smart-tv-set-iptv',
    slug: 'smart-tv-set-iptv',
    title: 'How to Setup SET IPTV on Samsung & LG Smart TV',
    shortTitle: 'SET IPTV',
    deviceCategory: 'smart-tv',
    deviceCategoryLabel: 'Smart TV (Samsung & LG)',
    playerName: 'SET IPTV Player',
    playerType: 'Portal Upload App',
    icon: 'Tv',
    appLogo: iconSmartTv,
    difficulty: 'Easy',
    timeEstimate: '3 Mins',
    rating: 4.7,
    verifiedDate: 'August 2026',
    appUrl: 'https://cms.manage-setiptv.com/set.app',
    summary: 'A fast, lightweight Smart TV portal player available natively inside the Samsung Tizen Smart Hub and LG webOS Content Store. Upload your GlobalStreamHub M3U Plus playlist or Xtream credentials from your phone browser via the SET IPTV web portal—no FireStick or HDMI box required.',
    targetKeywords: [
      'set iptv samsung setup',
      'set iptv lg webos',
      'how to upload playlist to set iptv portal'
    ],
    loginType: 'm3u_url',
    sampleConfig: {
      portalUrl: 'https://cms.manage-setiptv.com/set.app',
      macFormat: '7C:64:56:XX:XX:XX',
      m3uFormat: 'http://uk-premium.streamdns.me:8080/get.php?username=stream_user9482&password=xxxx&type=m3u_plus&output=ts',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Install SET IPTV from Samsung Smart Hub or LG Content Store',
        description: 'Press the Home button on your Samsung Tizen or LG webOS remote, open the TV App Store, search for "SET IPTV", and click Install.',
        tip: 'Using a 5GHz Wi-Fi band or direct Ethernet cable into the back of your TV eliminates wireless packet loss during 4K live matches.'
      },
      {
        stepNumber: 2,
        title: 'Launch SET IPTV & Note Your TV MAC Address',
        description: 'Open SET IPTV on your Smart TV screen. Write down or photograph the unique TV MAC Address (format 7C:64:56:...) shown on the activation panel.',
      },
      {
        stepNumber: 3,
        title: 'Open the SET IPTV Management Portal & Upload Playlist',
        description: 'On your phone or laptop visit https://cms.manage-setiptv.com/set.app, type your TV MAC Address, choose Xtream Portal or M3U Plus URL, paste your GlobalStreamHub details, complete the captcha, and click Send.',
        actionUrl: 'https://cms.manage-setiptv.com/set.app',
        tip: 'Samsung & LG TVs have smaller RAM pools than FireSticks—ask support for a trimmed regional bouquet (e.g., UK + US + Sports) if your older TV takes over 15 seconds to parse 18,500+ channels.'
      },
      {
        stepNumber: 4,
        title: 'Reload SET IPTV & Configure Playback Buffer',
        description: 'Press the Red button (or Return/Reload) on your TV remote to download your channels and EPG. Open SET IPTV Settings and verify Video Player Type is set to Native Samsung/LG Hardware.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Video Player Engine',
        value: 'Native Samsung Tizen / LG webOS Player',
        explanation: 'Uses your television chipset directly for crisp 4K UHD HDR10 decoding and remote audio sync.',
      },
      {
        setting: 'Network Connection',
        value: 'Ethernet Cable or 5GHz Wi-Fi',
        explanation: 'Smart TV Wi-Fi chips are weaker than FireStick 4K Max antennas—wired Ethernet guarantees zero 60FPS frame drops.',
      },
      {
        setting: 'Stream Format',
        value: 'MPEG-TS (.ts) or HLS (.m3u8)',
        explanation: 'Use MPEG-TS by default; switch to HLS inside the SET IPTV portal if an older 2018–2020 TV model struggles with audio codecs.',
      },
    ],
    faqs: [
      {
        q: 'Does SET IPTV work on older Samsung (2017–2021) and LG Smart TVs without a FireStick?',
        a: 'Yes! SET IPTV runs directly on Samsung Tizen 3.0+ and LG webOS 3.5+ Smart TVs using only your standard TV remote.',
      },
      {
        q: 'Why does SET IPTV say "Playlist Empty" or take long to load on Smart TV?',
        a: 'Either a space was pasted inside the M3U/Xtream URL on cms.manage-setiptv.com, or your older TV ran low on memory loading 65,000+ VODs. Unplug your TV from the wall for 60 seconds to clear TV RAM, or ask WhatsApp support to trim unused foreign bouquets.',
      },
      {
        q: 'Can I switch between SET IPTV and IBO Player Pro on the same GlobalStreamHub line?',
        a: 'Yes! You can manage your playlist URLs anytime across SET IPTV, IBO Player Pro, or an external FireStick—as long as only your active connection count is streaming simultaneously.',
      },
    ],
    pros: [
      'Simple web-based remote upload',
      'High compatibility with older Samsung & LG smart TV models',
      'Zero external HDMI boxes, power cables, or extra remotes required',
    ],
  },

  // 11. Formuler - MyTVOnline 3 (MOL3)
  {
    id: 'guide-formuler-mytvonline3',
    slug: 'formuler-mytvonline3',
    title: 'How to Setup Formuler MyTVOnline 3 (MOL3 & MOL2) on Z11 Pro Max',
    shortTitle: 'Formuler MOL3',
    deviceCategory: 'formuler-mag',
    deviceCategoryLabel: 'Formuler & MAG Boxes',
    playerName: 'MyTVOnline 3 (MOL3)',
    playerType: 'Proprietary Hardware OS',
    icon: 'Cpu',
    appLogo: iconFormulerMag,
    difficulty: 'Easy',
    timeEstimate: '2 Mins',
    rating: 5.0,
    verifiedDate: 'August 2026',
    badge: 'Ultimate Hardware Experience',
    popular: true,
    summary: 'MyTVOnline 3 (MOL3) exclusively on Formuler Z11 Pro Max, Z11 Pro, and Z Mini boxes is renowned worldwide as the pinnacle dedicated IPTV hardware experience—delivering instant 0.2s channel switching, Picture-in-Picture, USB DVR time-shifting, and dual Xtream/Stalker portal aggregation.',
    targetKeywords: [
      'formuler z11 pro max setup iptv',
      'mytvonline3 mol3 setup guide',
      'formuler xtream api setup',
      'how to setup formuler z10 mol2'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      portalUrl: 'http://uk-premium.streamdns.me:8080/c',
      macFormat: '00:1E:B8:XX:XX:XX',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Launch MyTVOnline 3 (or MOL2) on Your Formuler Box',
        description: 'Power on your Formuler Z11 Pro Max, Z11 Pro, or Z10 and open the built-in MyTVOnline 3 app from the home launcher.',
        tip: 'Always accept official Formuler Market firmware and Audio Optimizer updates before adding your portal.'
      },
      {
        stepNumber: 2,
        title: 'Open Connections & Add Content Source',
        description: 'Press the Menu button, go to Content Manager > Content Sources > Add Content Source, and choose "Xtream Codes API" (recommended for faster VOD & multi-room flexibility) or Stalker Portal.',
      },
      {
        stepNumber: 3,
        title: 'Enter GlobalStreamHub Server URL & Credentials',
        description: 'Set Nickname to GlobalStreamHub 4K, enter Server URL (http://uk-premium.streamdns.me:8080), Username, and Password, and ensure VOD & Series toggles are enabled.',
      },
      {
        stepNumber: 4,
        title: 'Verify Automatic Framerate, EPG Offset & Time-Shift',
        description: 'Click Connect. Open MOL3 Settings > Player Options to enable AFR (Automatic Frame Rate) and attach an external USB/MicroSD drive if you want live pause/rewind and scheduled match recording.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'EPG Mode',
        value: 'UTC / UK Timezone Match',
        explanation: 'Synchronizes full 7-day TV schedule with zero hour offset for UK, US, and EU broadcasters.',
      },
      {
        setting: 'Buffer Time',
        value: 'Normal (3s)',
        explanation: 'Optimal for real-time live sports stability on gigabit fibre connections.',
      },
      {
        setting: 'Automatic Frame Rate (AFR)',
        value: 'On (TV Live + VOD)',
        explanation: 'Automatically switches HDMI output between 50Hz UK football, 60Hz US sports, and 24p 4K HDR movies.',
      },
    ],
    faqs: [
      {
        q: 'Should I connect Formuler MyTVOnline 3 using Xtream Codes API or MAC/ID Portal?',
        a: 'We strongly recommend Xtream Codes API on MOL3: it lets you load full EPG + 65,000+ VODs quickly, keeps backups portable across devices, and supports multi-portal simultaneous search.',
      },
      {
        q: 'How do I fix missing audio codecs on certain Formuler 4K movies?',
        a: 'Install the free "Audio Optimizer" utility from Formuler Market directly on your Z11/Z10 box—it adds AC3/DTS passthrough codecs in 10 seconds.',
      },
      {
        q: 'Can I record live Premier League or PPV fights on Formuler Z11?',
        a: 'Yes! Plug a high-speed USB 3.0 flash drive or SSD into your Formuler box, format it inside Formuler storage settings, and press the Record key anytime in MyTVOnline 3.',
      },
    ],
    pros: [
      'Hardware-integrated Bluetooth remote with dedicated Guide and VOD buttons',
      'Simultaneous multi-screen and background recording to USB/SSD',
      'Universal search across 18,500+ live channels and 65,000+ movies',
    ],
  },

  // 12. MAG Box - Infomir Stalker Portal
  {
    id: 'guide-mag-box-stalker',
    slug: 'mag-box-stalker',
    title: 'How to Setup MAG Box (254 / 322 / 424 / 524) with Stalker Portal',
    shortTitle: 'MAG Stalker Box',
    deviceCategory: 'formuler-mag',
    deviceCategoryLabel: 'Formuler & MAG Boxes',
    playerName: 'MAG Infomir Embedded Linux',
    playerType: 'Hardware MAC Stalker Middleware',
    icon: 'Radio',
    appLogo: iconFormulerMag,
    difficulty: 'Easy',
    timeEstimate: '2 Mins',
    rating: 4.8,
    verifiedDate: 'August 2026',
    summary: 'Step-by-step setup guide for Infomir MAG 254, 256, 322, 424, 520, and MAG 524w3 Linux set-top boxes using your hardware MAC address (00:1A:79:...) and dedicated Stalker/Ministra middleware portal URL.',
    targetKeywords: [
      'mag 254 setup iptv portal',
      'mag 524 portal url setup',
      'how to setup stalker portal mag box'
    ],
    loginType: 'mac_portal',
    sampleConfig: {
      portalUrl: 'http://uk-premium.streamdns.me:8080/c',
      macFormat: '00:1A:79:XX:XX:XX',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Locate & Register Your MAG MAC Address',
        description: 'Flip your MAG box over to read the sticker MAC address starting with 00:1A:79:... and share this MAC via WhatsApp/checkout so our system binds your VIP line to your hardware.',
        tip: 'Verify the characters 0 (zero) vs O and B vs 8 carefully—one wrong digit prevents Stalker portal authentication.'
      },
      {
        stepNumber: 2,
        title: 'Open Inner Portal System Settings',
        description: 'Boot your MAG box. If an existing portal loads, press SET / Setup on the Infomir remote (or boot briefly without Ethernet plugged in) to open Inner Portal > Settings > System Settings.',
      },
      {
        stepNumber: 3,
        title: 'Navigate to Servers > Portals',
        description: 'Inside System Settings select "Servers" > "Portals", highlight "Portal 1 Name", press the Keyboard button on your remote, and type "GlobalStreamHub 4K".',
      },
      {
        stepNumber: 4,
        title: 'Enter Portal 1 URL & Save',
        description: 'Highlight "Portal 1 URL" and type http://uk-premium.streamdns.me:8080/c exactly (lowercase /c at the end), then press OK to save.',
        codeOrValue: 'http://uk-premium.streamdns.me:8080/c',
      },
      {
        stepNumber: 5,
        title: 'Set Timezone (Europe/London) & Restart Portal',
        description: 'Set Localization to Europe/London (or your local timezone) under Settings > Localization so EPG program times align cleanly, then click "Restart Portal" to boot straight into Live TV.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Video Output Mode',
        value: '1080p-50 or 2160p-50 (MAG 424/524)',
        explanation: 'Matches native 50fps UK & European live sports broadcasts without 60Hz pulldown stutter.',
      },
      {
        setting: 'Buffer Size',
        value: '2 Seconds (Settings > Advanced)',
        explanation: 'Prevents packet stalls during high-bitrate evening football matches.',
      },
      {
        setting: 'Portal Localization',
        value: 'Europe/London (or Regional Zone)',
        explanation: 'Ensures the Stalker middleware EPG clock matches real local kickoff times.',
      },
    ],
    faqs: [
      {
        q: 'Why does my MAG box show "Your STB is blocked" or "Page loading error"?',
        a: 'This almost always means either your 00:1A:79 MAC address has not been linked to an active subscription yet, a character in the Portal URL has a typo, or your ISP router is blocking the portal hostname—contact WhatsApp support for a direct backup portal URL.',
      },
      {
        q: 'Can a MAG 524 or 424 box play 4K HDR channels?',
        a: 'Yes! MAG 420/424 and MAG 520/524 boxes feature 4K HEVC/H.265 hardware decoding. Older MAG 254 boxes are capped at 1080p HD, so stick to Full HD 60fps feeds on MAG 254.',
      },
      {
        q: 'How do I fix missing EPG times on my MAG box?',
        a: 'Open Inner Portal > System Settings > Localization, choose your exact city/country NTP timezone, save, and restart the portal.',
      },
    ],
    pros: [
      'Classic set-top box interface with dedicated numeric channel keys',
      'Zero Android bloatware or background app interference',
      'Direct one-button boot into TV channels for effortless family use',
    ],
  },

  // 13. PC & Mac - IPTV Smarters Pro Desktop
  {
    id: 'guide-windows-mac-smarters',
    slug: 'windows-mac-smarters',
    title: 'How to Setup IPTV Smarters Pro on Windows 11/10 PC & Apple Mac',
    shortTitle: 'PC & Mac Desktop',
    deviceCategory: 'pc-web',
    deviceCategoryLabel: 'Windows PC, Mac & Web Player',
    playerName: 'IPTV Smarters Pro Desktop',
    playerType: 'Native Windows (.exe) & Mac (.dmg)',
    icon: 'Laptop',
    appLogo: iconPcWeb,
    difficulty: 'Easy',
    timeEstimate: '2 Mins',
    rating: 4.9,
    verifiedDate: 'August 2026',
    appUrl: 'https://www.iptvsmarters.com/#downloads',
    summary: 'Stream all 18,500+ live 4K sports channels and 65,000+ VODs natively on Windows 11/10 PCs, gaming laptops, and macOS Apple Silicon/Intel Macs with multi-window viewing, keyboard channel navigation, and dual-monitor full screen.',
    targetKeywords: [
      'iptv smarters windows 11 download',
      'iptv smarters pro mac dmg setup',
      'how to watch iptv on laptop pc'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Download IPTV Smarters Desktop (Or Official CBR TV Desktop)',
        description: 'Download the official Windows (.exe) or macOS (.dmg) desktop package directly from iptvsmarters.com—or grab our native CBR TV Desktop client built with zero extra setup.',
        actionUrl: 'https://www.iptvsmarters.com/#downloads',
        tip: 'On macOS, if Gatekeeper warns about an internet download, right-click the app in Applications and select Open.'
      },
      {
        stepNumber: 2,
        title: 'Install & Launch Desktop Player',
        description: 'Run the Windows setup wizard (or drag Smarters into Applications on Mac) and open IPTV Smarters Pro.',
      },
      {
        stepNumber: 3,
        title: 'Enter Xtream Codes API & Enable Hardware GPU Decoding',
        description: 'Select "Login with Xtream Codes API", paste your Server URL, Username, and Password, click Add User, and open Settings > Player to confirm Hardware GPU Acceleration is active for silky 4K 60FPS playback.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Hardware GPU Decoding',
        value: 'Enabled (DXVA2 / VideoToolbox)',
        explanation: 'Uses NVIDIA, AMD, Intel QuickSync, or Apple M-Series GPUs for silent, cool 4K 60FPS playback.',
      },
      {
        setting: 'Stream Format',
        value: 'MPEG-TS (.ts)',
        explanation: 'Lowest delay on live Premier League, F1, and UFC broadcasts.',
      },
      {
        setting: 'Display Scaling',
        value: '16:9 Fit to Screen (Multi-Monitor Ready)',
        explanation: 'Run Live Sports full screen on a second monitor while working normally on your primary display.',
      },
    ],
    faqs: [
      {
        q: 'Does IPTV Smarters Desktop work on Windows 11 ARM and Apple Silicon Macs (M1–M4)?',
        a: 'Yes! Both Windows 10/11 PCs and Apple Silicon Macs run natively—or you can install our dedicated CBR TV Desktop app or stream straight from Chrome via the WebTV portal.',
      },
      {
        q: 'How do I fix a black screen with audio only in IPTV Smarters on Windows?',
        a: 'Toggle Hardware Decoding inside Smarters Player Settings, or open the channel with our dedicated CBR TV Desktop or VLC Media Player for broader HEVC/Dolby codec support.',
      },
      {
        q: 'Can I watch on both my Windows PC and my living room FireStick?',
        a: 'Yes! Your GlobalStreamHub credentials work across all devices; simply ensure active simultaneous streams stay within your plan connection limit (1 to 5 screens).',
      },
    ],
    pros: [
      'Multi-monitor full-screen support (watch sports on monitor 2 while working on monitor 1)',
      'Hardware decoding for Intel, AMD, and Apple Silicon M1/M2/M3/M4 chips',
    ],
  },

  // 14. Web Player - Instant Browser Play
  {
    id: 'guide-webtv-browser-player',
    slug: 'webtv-browser-player',
    title: 'How to Watch StreamUK Instantly via Web Browser (Zero Install)',
    shortTitle: 'Web Browser TV',
    deviceCategory: 'pc-web',
    deviceCategoryLabel: 'Windows PC, Mac & Web Player',
    playerName: 'StreamUK WebTV Online Player',
    playerType: 'Web Browser (Chrome / Edge / Safari)',
    icon: 'Laptop',
    appLogo: iconPcWeb,
    difficulty: 'Quick',
    timeEstimate: '30 Secs',
    rating: 5.0,
    verifiedDate: 'August 2026',
    badge: 'Fastest Setup (30 Secs)',
    popular: true,
    appUrl: 'https://webtv.iptvsmarters.com',
    summary: 'Zero installation required! Open Google Chrome, Microsoft Edge, Safari, or Firefox on any device, type your credentials, and start streaming live 4K channels and movies instantly in your browser tab.',
    targetKeywords: [
      'webtv iptv player browser',
      'watch iptv in google chrome',
      'globalstreamhub online web player',
      'no install iptv web browser'
    ],
    loginType: 'webtv',
    sampleConfig: {
      serverUrl: 'https://webtv.iptvsmarters.com',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Open WebTV Player in Any Browser',
        description: 'Navigate to https://webtv.iptvsmarters.com (or http://uk-premium.streamdns.me:8080/webplayer) on your laptop, phone, or tablet.',
        actionUrl: 'https://webtv.iptvsmarters.com',
      },
      {
        stepNumber: 2,
        title: 'Enter Username & Password',
        description: 'Type your Username and Password received on WhatsApp/Email upon instant activation.',
      },
      {
        stepNumber: 3,
        title: 'Click Sign In & Stream',
        description: 'Your complete live TV lineup and on-demand movies will load immediately in your browser.',
      },
    ],
    faqs: [
      {
        q: 'Does WebTV require installing any browser extension or plugin?',
        a: 'No! It is a 100% native HTML5 Web player running directly in standard browsers with hardware video decoding.'
      },
      {
        q: 'Can I cast WebTV from my laptop to a Chromecast or Smart TV?',
        a: 'Yes, click the Google Cast icon in the Chrome browser tab or use AirPlay on Safari to cast effortlessly.'
      }
    ],
    pros: [
      'Works on literally any device with a browser (PC, Chromebook, Tesla Screen, iPad)',
      'No files or apps to download or configure',
      'Instant access in under 30 seconds',
    ],
  },

  // 15. FireStick - XCIPTV Player
  {
    id: 'guide-firestick-xciptv',
    slug: 'firestick-xciptv',
    title: 'How to Install XCIPTV Player on Amazon FireStick & Fire TV',
    shortTitle: 'XCIPTV FireStick',
    deviceCategory: 'firestick',
    deviceCategoryLabel: 'Amazon FireStick & Fire TV',
    playerName: 'XCIPTV Player Pro',
    playerType: 'ExoPlayer & VLC Dual Core APK',
    icon: 'Flame',
    appLogo: iconFirestick,
    difficulty: 'Easy',
    timeEstimate: '2 Mins',
    rating: 4.8,
    verifiedDate: 'August 2026',
    badge: 'Dual Player Engine',
    popular: false,
    downloaderCode: '537992',
    appUrl: 'https://xciptv.com',
    summary: 'XCIPTV features a sleek cable-style layout with dual built-in video engines (ExoPlayer and VLC Player), automatic EPG schedule refreshing, and customizable buffer tuning for Amazon FireStick 4K, 4K Max, and Fire TV Cube.',
    targetKeywords: [
      'xciptv firestick setup',
      'downloader code 537992 xciptv',
      'how to setup xciptv xtream codes',
      'xciptv 4k fire tv'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Enable Unknown Sources & Open Downloader on FireStick',
        description: 'In FireStick Settings > My Fire TV > Developer Options, allow Downloader under Install Unknown Apps, then launch Downloader from your home screen.',
      },
      {
        stepNumber: 2,
        title: 'Enter XCIPTV Shortcode: 537992',
        description: 'Type official shortcode 537992 (or mirror code 36009) into Downloader and click Go to fetch the latest XCIPTV APK package.',
        codeOrValue: '537992',
      },
      {
        stepNumber: 3,
        title: 'Install, Clean Up APK & Open XCIPTV',
        description: 'Click Install when prompted, then delete the temporary APK installer to preserve FireStick storage before clicking Open.',
      },
      {
        stepNumber: 4,
        title: 'Enter GlobalStreamHub Xtream Server Details',
        description: 'Enter Server URL (http://uk-premium.streamdns.me:8080), your Username, and Password carefully with zero spaces.',
      },
      {
        stepNumber: 5,
        title: 'Sign In & Select ExoPlayer for 4K Sports',
        description: 'Click Sign In to download your 18,500+ channels and 65,000+ VODs. Open XCIPTV Settings > Player Settings and set Live TV to ExoPlayer (Hardware) for stutter-free 60FPS football.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Live TV Player Engine',
        value: 'ExoPlayer (Hardware)',
        explanation: 'Provides crisp hardware-decoded 4K 60FPS sports playback on FireStick 4K and Fire TV Cube.',
      },
      {
        setting: 'VOD Movies Player Engine',
        value: 'VLC Player Engine',
        explanation: 'Built-in fallback engine that smoothly handles multi-track MKV audio and external subtitles.',
      },
      {
        setting: 'Stream Format',
        value: 'MPEG-TS (.ts)',
        explanation: 'Delivers fast live channel switching and low broadcast delay.',
      },
    ],
    faqs: [
      {
        q: 'Which player engine is best in XCIPTV?',
        a: 'ExoPlayer is recommended for live sports 60FPS streams and low-latency zapping; VLC Player works best for older movies with multi-language audio tracks or ASS subtitles.'
      },
      {
        q: 'Why does XCIPTV say "Login Failed" when my credentials are correct?',
        a: 'Verify there is no trailing space after your Username/Password and confirm http:// (not https://) matches your activation sheet.'
      },
      {
        q: 'Can I turn off adult channels or lock categories inside XCIPTV?',
        a: 'Yes! Open Settings > Parental Control inside XCIPTV, create a 4-digit PIN, and hide or lock any category you prefer.'
      }
    ],
    pros: [
      'Dual video player architecture (ExoPlayer + VLC)',
      'Built-in automatic EPG sync and manual refresh options',
      'Customizable home screen shortcuts and catch-up support',
    ],
  },

  // 16. Android TV - IPTV Smarters Pro
  {
    id: 'guide-android-tv-smarters-pro',
    slug: 'android-tv-smarters-pro',
    title: 'How to Setup IPTV Smarters Pro on Android TV & Google TV',
    shortTitle: 'Smarters Android TV',
    deviceCategory: 'android-tv',
    deviceCategoryLabel: 'Android TV, Google TV & Shield',
    playerName: 'IPTV Smarters Pro 2026',
    playerType: 'Official Android TV App',
    icon: 'Smartphone',
    appLogo: iconSmarters,
    difficulty: 'Easy',
    timeEstimate: '2 Mins',
    rating: 4.9,
    verifiedDate: 'August 2026',
    badge: 'Universal Favorite',
    popular: true,
    downloaderCode: '80198',
    appUrl: 'https://www.iptvsmarters.com/smarters.apk',
    summary: 'Install IPTV Smarters Pro on any Android TV or Google TV device (Sony Bravia, Philips, TCL, Nvidia Shield Pro, Chromecast with Google TV, Xiaomi Box) to stream 18,500+ live 4K channels and 65,000+ movies with clean remote navigation.',
    targetKeywords: [
      'iptv smarters android tv setup',
      'google tv smarters pro apk',
      'nvidia shield iptv smarters',
      'smarters pro xtream codes android'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Install Downloader on Android TV & Fetch Code 80198',
        description: 'Install "Downloader by AFTVnews" from the Google Play Store on your Android TV / Google TV, enable Install Unknown Apps for Downloader in Security settings, and type shortcode 80198.',
        codeOrValue: '80198',
        tip: 'For an official pre-configured experience with Anti-ISP routing built in, enter Downloader code 2130837 for CBR TV.'
      },
      {
        stepNumber: 2,
        title: 'Launch Smarters & Select Xtream Codes API',
        description: 'Open IPTV Smarters Pro, choose TV layout when asked for device type, accept Terms, and select "Login with Xtream Codes API".',
      },
      {
        stepNumber: 3,
        title: 'Enter Your GlobalStreamHub Credentials',
        description: 'Enter Playlist Name (GlobalStreamHub), Server URL (http://uk-premium.streamdns.me:8080), Username, and Password.',
      },
      {
        stepNumber: 4,
        title: 'Add User & Enable Hardware Decoder Playback',
        description: 'Click "Add User" to download Live TV, Movies, Series, and Catch-up. Open Settings > Player Settings and pick Hardware Decoder for crisp 4K UHD on your television.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Player Selection',
        value: 'Hardware Decoder (Native)',
        explanation: 'Uses native Android TV MediaCodec hardware pipelines for smooth 50fps/60fps 4K sports.',
      },
      {
        setting: 'Stream Format',
        value: 'MPEG-TS (.ts)',
        explanation: 'Recommended for zero-lag channel zapping and synchronized EPG feeds.',
      },
      {
        setting: 'EPG Auto Update',
        value: 'Daily / On Start',
        explanation: 'Keeps Premier League, Champions League, and TV show listings fresh.',
      },
    ],
    faqs: [
      {
        q: 'Does Smarters Pro support parental PIN control on Android TV?',
        a: 'Yes, you can set a custom 4-digit PIN in Settings > Parental Control to lock Adult or specific channel categories.'
      },
      {
        q: 'How do I transfer my Smarters Pro login using my phone keyboard on Google TV?',
        a: 'Install the Google TV / Google Home app on your phone, tap the Remote Keyboard button, and paste your Server URL and password directly into the TV input box.'
      },
      {
        q: 'Does IPTV Smarters Pro run on Sony Bravia, TCL, and Hisense Google TVs?',
        a: 'Yes! Any television running Android TV 8+ or Google TV supports Smarters Pro and our CBR TV app (Downloader code 2130837) without needing a separate FireStick.'
      }
    ],
    pros: [
      'Simple, intuitive tile interface for family use',
      'Integrated Catch-Up TV player with timeline',
      'Multiple user profiles on one device',
    ],
  },

  // 17. Android TV - OTT Navigator
  {
    id: 'guide-android-tv-ott-navigator',
    slug: 'android-tv-ott-navigator',
    title: 'How to Setup OTT Navigator IPTV on Android TV & Shield TV',
    shortTitle: 'OTT Navigator 4K',
    deviceCategory: 'android-tv',
    deviceCategoryLabel: 'Android TV, Google TV & Shield',
    playerName: 'OTT Navigator IPTV Pro',
    playerType: 'Advanced Power-User Player',
    icon: 'Smartphone',
    appLogo: iconAndroidTv,
    difficulty: 'Medium',
    timeEstimate: '3 Mins',
    rating: 4.9,
    verifiedDate: 'August 2026',
    badge: 'Best Power-User Player',
    appUrl: 'https://play.google.com/store/apps/details?id=studio.scillarium.ottnavigator',
    summary: 'OTT Navigator is the deepest customizable IPTV player for Android TV and Nvidia Shield TV Pro enthusiasts—featuring dynamic Studio timeline guides, multi-view PiP, MediaCodec/VLC codec selection, auto-reconnect, and multi-provider merging.',
    targetKeywords: [
      'ott navigator android tv setup',
      'ott navigator iptv google play',
      'best power user iptv player android tv'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Install OTT Navigator from Google Play Store',
        description: 'Open Google Play Store on your Android TV, Google TV, or Nvidia Shield Pro and install "OTT Navigator IPTV".',
        actionUrl: 'https://play.google.com/store/apps/details?id=studio.scillarium.ottnavigator',
      },
      {
        stepNumber: 2,
        title: 'Add Provider Using Xtream Codes',
        description: 'Launch OTT Navigator, open Settings > Provider > Add Provider, and choose "Xtream Codes" (this loads channels, VOD, and catch-up cleanly).',
      },
      {
        stepNumber: 3,
        title: 'Enter GlobalStreamHub Server URL, Username & Password',
        description: 'Type your Server URL, Username, and Password, set Provider Name to GlobalStreamHub 4K, and press Apply to sync all 18,500+ channels.',
        tip: 'Enable "Reload EPG on launch" in Provider properties so matchday kickoffs are always current.'
      },
      {
        stepNumber: 4,
        title: 'Enable Studio EPG Layout & Hardware Codec',
        description: 'Go to Settings > Visual > Interface Template to activate Studio mode, then open Settings > Player and confirm MediaCodec Hardware Acceleration and Auto Frame Rate are enabled.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Video Codec Engine',
        value: 'MediaCodec (Hardware)',
        explanation: 'Unlocks zero-drop 4K HEVC/H.265 60FPS playback and Shield AI upscaling.',
      },
      {
        setting: 'UI Template',
        value: 'Studio Grid / Timeline',
        explanation: 'Provides an interactive preview screen beside the live channel & EPG list.',
      },
      {
        setting: 'Auto-Reconnect on Stall',
        value: 'Enabled',
        explanation: 'Automatically resumes the live stream seamlessly if your home Wi-Fi drops briefly.',
      },
    ],
    faqs: [
      {
        q: 'Why choose OTT Navigator over TiviMate or Smarters on Shield TV?',
        a: 'OTT Navigator offers granular codec debugging, picture-in-picture channel browsing, custom audio delay/equalizer offsets, and multi-view grids.'
      },
      {
        q: 'Can OTT Navigator play 4K HDR VOD movies with external subtitles?',
        a: 'Yes! OTT Navigator supports built-in multi-language subtitles plus OpenSubtitles/VLC track switching.'
      },
      {
        q: 'Is OTT Navigator free on Android TV?',
        a: 'Yes, the core Live TV, Xtream Codes login, and EPG guide work free on Google Play, with optional Studio/PiP upgrades inside the app.'
      }
    ],
    pros: [
      'Deepest customization of any Android player',
      'Dynamic Picture-in-Picture window while browsing',
      'Advanced audio equalizer and video sharpening shaders',
    ],
  },

  // 18. Smart TV - Smart One IPTV
  {
    id: 'guide-smart-tv-smart-one',
    slug: 'smart-tv-smart-one',
    title: 'How to Setup Smart One IPTV on Samsung Tizen & LG webOS Smart TV',
    shortTitle: 'Smart One IPTV',
    deviceCategory: 'smart-tv',
    deviceCategoryLabel: 'Smart TV (Samsung & LG)',
    playerName: 'Smart One IPTV Player',
    playerType: 'Smart TV App Store',
    icon: 'Tv',
    appLogo: iconSmartTv,
    difficulty: 'Easy',
    timeEstimate: '3 Mins',
    rating: 4.8,
    verifiedDate: 'August 2026',
    badge: 'Samsung & LG Certified',
    appUrl: 'https://smartone-iptv.com/plugin/smart_one/main_generate',
    summary: 'Smart One IPTV is an official Smart Hub / LG Content Store application built specifically for Samsung Tizen and LG webOS Smart TVs—supporting LG Magic Remote pointer navigation, fast MAC-key Xtream activation, and direct 4K HDR playback without extra hardware.',
    targetKeywords: [
      'smart one iptv samsung setup',
      'smart one iptv lg webos',
      'upload playlist smart one iptv',
      'samsung smart tv iptv app without firestick'
    ],
    loginType: 'mac_portal',
    sampleConfig: {
      portalUrl: 'https://smartone-iptv.com/plugin/smart_one/main_generate',
      macFormat: '74:E5:43:XX:XX:XX',
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Install Smart One IPTV from Your TV App Store',
        description: 'Open Samsung Apps or the LG Content Store on your Smart TV, search for "Smart One IPTV", and click Install.',
      },
      {
        stepNumber: 2,
        title: 'Note Your TV MAC Address & Key ID',
        description: 'Launch Smart One IPTV to view your TV MAC Address and activation Key ID shown in the top panel.',
      },
      {
        stepNumber: 3,
        title: 'Open Smart One Web Portal on Phone or PC',
        description: 'Visit https://smartone-iptv.com/plugin/smart_one/main_generate on your phone/PC, enter your TV MAC address, and select Xtream API Playlist.',
        actionUrl: 'https://smartone-iptv.com/plugin/smart_one/main_generate',
      },
      {
        stepNumber: 4,
        title: 'Enter GlobalStreamHub Credentials & Generate Smart Key',
        description: 'Input Playlist Name, Server URL, Username, and Password, then click "Add Playlist / Generate Smart Key".',
        tip: 'Using Xtream API inside Smart One avoids parsing slow oversized M3U files on TV memory.'
      },
      {
        stepNumber: 5,
        title: 'Reload Smart One on TV & Enjoy 4K Channels',
        description: 'Press the Reload / Green button on your TV remote (or restart the app) to load all live channels, EPG, and VOD categories.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Player Type',
        value: 'Samsung / LG Native Player',
        explanation: 'Uses hardware-accelerated Tizen/webOS video pipelines for 4K HDR10 and crisp live sports motion.',
      },
      {
        setting: 'Connection Type',
        value: 'Xtream Codes API via Portal',
        explanation: 'Loads large 18,500+ channel lineups faster than raw M3U text files on TV RAM.',
      },
      {
        setting: 'Network',
        value: 'Ethernet or 5GHz Wi-Fi',
        explanation: 'Ensures consistent 35+ Mbps throughput for native 4K UHD broadcasts.',
      },
    ],
    faqs: [
      {
        q: 'Does Smart One IPTV work with the LG Magic Remote cursor?',
        a: 'Yes, full pointer/air-mouse navigation and scroll-wheel channel browsing are supported on all LG webOS models.'
      },
      {
        q: 'How is Smart One IPTV different from IBO Player or SET IPTV on Samsung TVs?',
        a: 'All three run natively on Samsung Tizen & LG webOS without a FireStick; Smart One is particularly responsive with LG Magic Remote scrolling and Xtream portal switching.'
      },
      {
        q: 'What should I do if Smart One stalls loading channels on an older Smart TV?',
        a: 'Unplug the TV power cord for 30 seconds to clear cached TV memory, or message WhatsApp support so we can customize a lighter UK/US/Sports bouquet for older Smart TVs.'
      }
    ],
    pros: [
      'Native Samsung Tizen & LG webOS store installation',
      'Full Magic Remote pointer and scroll wheel support',
      'Fast channel loading with 4K UHD HDR10 support',
    ],
  },

  // 19. Apple - Snapp IPTV 4K
  {
    id: 'guide-apple-tv-snapp-uhd',
    slug: 'apple-tv-snapp-uhd',
    title: 'How to Setup Snapp IPTV 4K on Apple TV, iPhone & iPad',
    shortTitle: 'Snapp 4K Apple TV',
    deviceCategory: 'apple',
    deviceCategoryLabel: 'Apple TV 4K & iOS',
    playerName: 'Snapp IPTV 4K Player',
    playerType: 'Official Apple App Store',
    icon: 'Tv',
    appLogo: iconAppleTv,
    difficulty: 'Quick',
    timeEstimate: '2 Mins',
    rating: 4.8,
    verifiedDate: 'August 2026',
    badge: 'tvOS 17/18 Ready',
    appUrl: 'https://apps.apple.com/app/snapp-iptv/id1584988771',
    summary: 'Snapp IPTV 4K is a clean, ultra-lightweight Apple App Store player built for tvOS, iOS, and iPadOS—offering sub-second channel zapping, Siri Remote touchpad gestures, Dolby 5.1 audio passthrough, and low-RAM startup for Apple TV 4K.',
    targetKeywords: [
      'snapp iptv apple tv',
      'apple tv 4k iptv player app store',
      'best free iptv app for apple tv 2026'
    ],
    loginType: 'xtream_codes',
    sampleConfig: {
      serverUrl: 'http://uk-premium.streamdns.me:8080',
      username: 'stream_user9482',
      password: '••••••••••••',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Open Apple TV, iPhone, or iPad App Store',
        description: 'Open the official App Store on your Apple TV 4K, iPhone, or iPad and search for "Snapp IPTV".',
        actionUrl: 'https://apps.apple.com/app/snapp-iptv/id1584988771',
      },
      {
        stepNumber: 2,
        title: 'Install & Launch Snapp IPTV',
        description: 'Click Get to install Snapp IPTV directly via your Apple ID (zero sideloading or developer profiles needed), then open the app.',
      },
      {
        stepNumber: 3,
        title: 'Select Xtream Codes API & Paste Credentials',
        description: 'Choose Xtream Codes login and paste your Server URL, Username, and Password using the iPhone Apple TV Remote keyboard.',
        tip: 'Enable Apple TV > Settings > Video and Audio > Match Frame Rate for judder-free UK 50Hz and US 60Hz live sports.'
      },
      {
        stepNumber: 4,
        title: 'Save Playlist & Start Watching 4K 60FPS',
        description: 'Click Save to load Live TV, EPG schedules, and VOD movies with instant channel zapping.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'tvOS Match Frame Rate',
        value: 'Enabled (Apple TV Video Settings)',
        explanation: 'Automatically aligns HDMI refresh rate with 50fps Premier League or 60fps NFL broadcasts.',
      },
      {
        setting: 'Audio Output',
        value: 'Dolby Digital 5.1 / Auto',
        explanation: 'Passes surround sound cleanly to HomePod stereo pairs or HDMI eARC soundbars.',
      },
    ],
    faqs: [
      {
        q: 'Does Snapp IPTV work on both Apple TV HD and Apple TV 4K?',
        a: 'Yes! Snapp IPTV runs smoothly on Apple TV HD (1080p), all three generations of Apple TV 4K, iPhone, and iPad.'
      },
      {
        q: 'Is Snapp IPTV or IPTVX better for Apple TV 4K?',
        a: 'Snapp IPTV is ultra-fast and minimal for pure live TV zapping, whereas IPTVX and iMPlayer add Netflix-style Top Shelf VOD grids and iCloud cross-device syncing.'
      },
      {
        q: 'Does Snapp IPTV require a VPN on Apple TV?',
        a: 'No! Our Equinix CDN routing keeps UK, US, and European channels flowing cleanly over standard fibre broadband.'
      }
    ],
    pros: [
      'Smooth tvOS gesture remote navigation',
      'Fast channel zapping with minimal buffer',
      'Dolby Digital 5.1 audio passthrough',
    ],
  },

  // 20. PC & Mac - VLC Media Player
  {
    id: 'guide-vlc-media-player',
    slug: 'vlc-media-player',
    title: 'How to Stream IPTV on PC & Mac with VLC Media Player',
    shortTitle: 'VLC Media Player',
    deviceCategory: 'pc-web',
    deviceCategoryLabel: 'Windows PC, Mac & Web Player',
    playerName: 'VLC Media Player',
    playerType: 'Open Source Media Player',
    icon: 'Laptop',
    appLogo: iconPcWeb,
    difficulty: 'Quick',
    timeEstimate: '1 Min',
    rating: 4.7,
    verifiedDate: 'August 2026',
    badge: '100% Free & Open Source',
    appUrl: 'https://www.videolan.org/vlc/',
    summary: 'The iconic free, open-source VLC Media Player streams M3U Plus IPTV playlists natively on Windows 11/10, macOS, and Linux—complete with hardware HEVC decoding, custom network caching to eliminate Wi-Fi drops, and instant Ctrl+L / Cmd+Option+P channel search.',
    targetKeywords: [
      'vlc media player iptv setup',
      'how to stream m3u in vlc',
      'vlc open network stream iptv pc mac'
    ],
    loginType: 'm3u_url',
    sampleConfig: {
      m3uFormat: 'http://uk-premium.streamdns.me:8080/get.php?username=stream_user9482&password=xxxx&type=m3u_plus&output=ts',
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Install Official VLC Media Player',
        description: 'Download and install VLC 64-bit directly from the official VideoLAN website (videolan.org) on Windows, macOS, or Linux.',
        actionUrl: 'https://www.videolan.org/vlc/',
      },
      {
        stepNumber: 2,
        title: 'Open Network Stream (Ctrl+N / Cmd+N)',
        description: 'Launch VLC and click Media > Open Network Stream (or File > Open Network on Mac). Optionally click "Show more options" and increase Network Caching from 1000ms to 2500ms if on distant Wi-Fi.',
      },
      {
        stepNumber: 3,
        title: 'Paste Your GlobalStreamHub M3U Plus Link',
        description: 'Paste the full M3U Plus URL from your activation message (ending in &type=m3u_plus&output=ts) and verify there are no extra line breaks or spaces.',
        tip: 'Looking for full 7-day EPG TV guides and poster grids on PC/Mac instead of a plain playlist? Download our native CBR TV Desktop app on the /setup/cbr-tv-desktop/ page.'
      },
      {
        stepNumber: 4,
        title: 'Click Play & Press Ctrl+L for Searchable Channel List',
        description: 'Click Play, then press Ctrl+L (Windows) or Cmd+Option+P (Mac) to open the searchable playlist drawer and jump straight to Sky Sports, TNT, NFL, or 4K VOD categories.',
      },
    ],
    recommendedSettings: [
      {
        setting: 'Network Caching',
        value: '1500ms – 3000ms',
        explanation: 'Prevents short Wi-Fi hiccups from stuttering 4K 60FPS live sports streams.',
      },
      {
        setting: 'Hardware-Accelerated Decoding',
        value: 'Automatic (DXVA2 / VideoToolbox)',
        explanation: 'Reduces laptop CPU load and fan noise while playing 4K HEVC broadcasts.',
      },
      {
        setting: 'Playlist Loop Mode',
        value: 'Repeat Off / Manual Select',
        explanation: 'Stops VLC from endlessly skipping through channels if you pause a live stream.',
      },
    ],
    faqs: [
      {
        q: 'Why does VLC keep skipping to the next channel automatically?',
        a: 'If a feed momentarily disconnects or hits your simultaneous connection limit (because another TV is already streaming on a 1-device plan), VLC jumps to the next playlist entry. Pause streams on other devices first or increase Network Caching to 2500ms.'
      },
      {
        q: 'Can VLC show a 7-day EPG TV guide on Windows or Mac?',
        a: 'VLC displays channel names and groups cleanly with Ctrl+L, but does not render an interactive EPG grid. For a full Sky-style EPG grid on Windows, macOS, or Linux, use our native CBR TV Desktop app or WebTV browser player.'
      },
      {
        q: 'Does VLC work for IPTV on Linux (Ubuntu / Fedora / Steam Deck)?',
        a: 'Yes! VLC works natively on every Linux desktop and SteamOS using the exact same M3U Plus network URL.'
      }
    ],
    pros: [
      '100% free with zero ads or tracking',
      'Plays virtually every video and audio format on earth',
      'Extremely lightweight on laptop battery life',
    ],
  },
];
