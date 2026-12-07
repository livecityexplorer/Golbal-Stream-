const fs = require('fs');
const path = require('path');
const vm = require('vm');
const esbuild = require('esbuild');

const DOMAIN = 'https://globalstreamhub.net';
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&h=630&q=85';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Loads TypeScript data modules directly via esbuild in-memory bundling
 * so pre-rendered static HTML always reflects 100% of real application data.
 */
async function loadAppDatasets() {
  const virtualEntry = `
    export { BLOG_POSTS } from './src/data/blogData.ts';
    export { REGIONAL_CONFIG } from './src/data/regionalData.ts';
    export {
      ALL_SETUP_GUIDES,
      DEVICE_CATEGORIES,
      DOWNLOADER_SHORTCODES_VAULT,
      UK_ISP_OPTIMIZATIONS,
      CBR_TV_DESKTOP_DOWNLOADS,
      CBR_TV_OFFICIAL_GUIDE_DESKTOP
    } from './src/data/setupGuidesData.ts';
    export { SUBSCRIPTION_PLANS, CHANNEL_CATEGORIES, MOCK_CHANNELS, MOCK_REVIEWS, FAQS } from './src/data/mockData.ts';
    export { generateDynamicLiveFixtures } from './src/services/liveSportsService.ts';
  `;

  const assetStubPlugin = {
    name: 'asset-stub',
    setup(build) {
      build.onResolve({ filter: /\.(jpg|jpeg|png|webp|gif|svg|avif)$/i }, (args) => ({
        path: args.path,
        namespace: 'asset-stub',
      }));
      build.onLoad({ filter: /.*/, namespace: 'asset-stub' }, (args) => ({
        contents: `export default ${JSON.stringify('/assets/images/' + path.basename(args.path))};`,
        loader: 'js',
      }));
    },
  };

  const result = await esbuild.build({
    stdin: {
      contents: virtualEntry,
      resolveDir: process.cwd(),
      loader: 'ts',
    },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
    plugins: [assetStubPlugin],
    logLevel: 'silent',
  });

  const code = result.outputFiles[0].text;
  const mod = { exports: {} };
  const sandbox = {
    module: mod,
    exports: mod.exports,
    require,
    console,
    Date,
    Math,
    Intl,
    JSON,
    Object,
    Array,
    String,
    Number,
    Boolean,
    RegExp,
    Error,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    process,
  };
  vm.runInNewContext(code, sandbox);
  return mod.exports;
}

// Legacy non-canonical alias URLs -> clean canonical consolidation
const LEGACY_ALIAS_REDIRECTS = {
  '/uk-best-iptv': '/ukbestiptv/',
  '/usa-best-iptv': '/usabestiptv/',
  '/europe-most-stable-iptv': '/europemoststableiptv/',
  '/arabic-best-iptv': '/arabicbestiptv/',
  '/middle-east-iptv': '/arabicbestiptv/',
  '/blog/champions-league-2026-predictions-knockout-draw-4k-uhd-stream-guide': '/blog/who-will-win-uefa-champions-league-2026-2027-predictions-streaming-guide/',
  '/blog/el-clasico-real-madrid-barcelona-tactics-prediction-4k-streaming-guide': '/blog/la-liga-el-clasico-2026-2027-title-race-real-madrid-barcelona-streaming-guide/',
  '/blog/serie-a-scudetto-race-inter-juventus-napoli-predictions-4k-streaming-guide': '/blog/serie-a-scudetto-race-inter-napoli-juventus-2026-2027-streaming-guide/',
  '/blog/der-klassiker-bayern-munich-borussia-dortmund-tactics-4k-streaming-guide': '/blog/bundesliga-title-race-bayern-leverkusen-dortmund-2026-2027-streaming-guide/',
  '/blog/premier-league-top-four-race-aston-villa-newcastle-chelsea-tottenham-predictions': '/blog/premier-league-top-four-race-amorim-man-united-alonso-chelsea-streaming-guide/'
};

const REGIONAL_HREFLANG_ROUTES = new Set([
  '/uk-iptv',
  '/usa-iptv',
  '/canada-iptv',
  '/ireland-iptv',
  '/germany-iptv',
  '/france-iptv',
  '/spain-iptv',
  '/italy-iptv',
  '/netherlands-iptv',
  '/europe-iptv'
]);

const ROUTE_TO_MARKET = {
  '/uk-iptv': 'uk',
  '/usa-iptv': 'usa',
  '/canada-iptv': 'canada',
  '/ireland-iptv': 'ireland',
  '/germany-iptv': 'germany',
  '/france-iptv': 'france',
  '/spain-iptv': 'spain',
  '/italy-iptv': 'italy',
  '/netherlands-iptv': 'netherlands',
  '/europe-iptv': 'europe',
};

const SETUP_HUB_META = {
  'firestick': {
    category: 'firestick',
    h1: 'How to Setup IPTV on Amazon FireStick & Fire TV (2026 Guide)',
    title: 'Amazon FireStick 4K IPTV Setup Guide: CBR TV (2130837) & TiviMate | GlobalStreamHub',
    description: 'Step-by-step FireStick 4K Max, Fire TV Cube & Fire TV setup tutorials using official Downloader code 2130837 (CBR TV App), TiviMate, and IPTV Smarters Pro.',
    keywords: 'firestick iptv setup, firestick 4k max iptv, downloader code 2130837, tivimate firestick',
    overview: 'Amazon Fire TV devices (FireStick 4K Max Gen 2, FireStick 4K, Fire TV Cube, and Fire TV Omni) run Fire OS 6–8, giving you full hardware HEVC/H.265 4K 60FPS decoding and instant Downloader sideloading without needing a dedicated set-top box.',
    highlights: [
      'Official CBR TV App (Downloader Code 2130837): Pre-tuned with Anti-ISP routing so UK/US broadband throttling never interrupts Saturday 3pm football.',
      'Developer Options on Fire OS 8: Go to Settings > My Fire TV > About, click your device name 7 times, then enable Install Unknown Apps for Downloader.',
      'Dual-Band 5GHz & Wi-Fi 6E Support: Pair FireStick 4K Max with a 5GHz router channel (or Ugreen USB Ethernet adapter) for sub-15ms jitter on 4K HDR broadcasts.'
    ],
    faqs: [
      { q: 'What is the best Downloader code for FireStick 4K in 2026?', a: 'Enter official Downloader shortcode 2130837 for our dedicated CBR TV App, 289018 / 272483 for TiviMate, or 80198 for IPTV Smarters Pro.' },
      { q: 'Why does Developer Options not appear on my new FireStick 4K Max?', a: 'Amazon hides Developer Options by default on Fire OS 7 and 8. Open Settings > My Fire TV > About, highlight your Fire TV Stick name, and press the center Select button 7 times rapidly.' },
      { q: 'Which FireStick hardware model handles 4K 60FPS sports best?', a: 'FireStick 4K Max (Gen 2, 16GB storage, Wi-Fi 6E) and Fire TV Cube (Gen 3, built-in Ethernet) offer the fastest channel switching and thermal headroom.' }
    ]
  },
  'tivimate': {
    category: 'firestick',
    filterTerm: 'tivimate',
    h1: 'TiviMate IPTV Player Pro Setup Guide (Downloader Code 289018 / 272483)',
    title: 'TiviMate 4K IPTV Setup Guide & Downloader Code (289018) | GlobalStreamHub',
    description: 'Configure TiviMate IPTV Player Premium on FireStick, Android TV, and Nvidia Shield with Xtream Codes API, 7-day EPG, and multi-screen 4K sports playback.',
    keywords: 'tivimate setup, tivimate xtream codes, tivimate epg guide, tivimate premium buffer fix',
    overview: 'TiviMate is the premier Sky/Virgin cable-style IPTV interface for Amazon FireStick, Google TV, and Nvidia Shield TV Pro—combining sub-0.3s channel zapping, customizable 7-day EPG grids, Multi-View quad-screen sports playback, and SMB/USB DVR recording.',
    highlights: [
      'Xtream Codes API Login: Always connect TiviMate via Xtream Codes (Server URL + Username + Password) instead of flat M3U links so Live TV, 65,000+ VODs, and 7-day Catch-up stay properly indexed.',
      'Auto Frame Rate (AFR) for Sports: Toggle Settings > Playback > Auto Frame Rate ON so UK 50fps Premier League feeds and US 60fps NFL games play without motion judder.',
      'Multi-View Quad Screen: Hold OK on any live match > Multi-View > Add Screen to follow up to four simultaneous 60FPS fixtures.'
    ],
    faqs: [
      { q: 'What is the official TiviMate Downloader code for FireStick?', a: 'Enter Downloader code 289018 or 272483 (mirror 278077) on FireStick, or install TiviMate straight from the Google Play Store on Nvidia Shield and Google TV.' },
      { q: 'Does TiviMate work with GlobalStreamHub 7-day EPG and Catch-Up?', a: 'Yes! Once logged in via Xtream Codes API, TiviMate automatically downloads full 7-day UK/US/EU EPG schedules and marks Catch-Up channels with a clock icon.' },
      { q: 'How do I unlock TiviMate Premium across multiple TVs?', a: 'Register a TiviMate account via the TiviMate Companion Android app or tivimate.com, then sign in under Settings > Unlock Premium on up to 5 Android TV / FireStick devices.' }
    ]
  },
  'smarters': {
    category: 'firestick',
    filterTerm: 'smarters',
    h1: 'IPTV Smarters Pro & Smarters Lite Setup Guide (All Devices)',
    title: 'IPTV Smarters Pro Setup Guide for FireStick, Android, PC & Smart TV | GlobalStreamHub',
    description: 'Complete installation and login instructions for IPTV Smarters Pro across Amazon Fire TV, Android TV, Windows, macOS, and iOS.',
    keywords: 'iptv smarters pro login, smarters player lite setup, iptv smarters firestick code',
    overview: 'IPTV Smarters Pro (and Smarters Player Lite on Apple iOS/macOS) offers a clean 4-tile home layout separating Live TV, Movies, Series, and Catch-Up—making it one of the easiest cross-platform apps for families across FireStick, Android TV, iPhone, Windows, and Mac.',
    highlights: [
      'Cross-Platform Consistency: Run the same intuitive layout via Downloader code 80198 on FireStick/Android TV, App Store on iPhone/iPad, or native Windows/macOS installers.',
      'Built-In ExoPlayer & VLC Fallback: Switch seamlessly between Hardware Decoder and VLC inside Player Settings if any international channel uses uncommon audio codecs.',
      '4-Digit Parental PIN Locks: Hide or lock specific live categories or VOD ratings inside Settings > Parental Control in seconds.'
    ],
    faqs: [
      { q: 'Is IPTV Smarters Pro free to use with a GlobalStreamHub subscription?', a: 'Yes! Smarters Pro on FireStick/Android and Smarters Player Lite on iOS/iPadOS load Live TV, VOD Movies, Series, and EPG at zero extra app cost.' },
      { q: 'What format should I choose inside Smarters Pro Settings?', a: 'Keep Stream Format on MPEG-TS (.ts) for home broadband and fibre lines; switch to HLS (.m3u8) on iPhone 5G cellular travel if connections fluctuate.' },
      { q: 'Can I save multiple profiles inside IPTV Smarters Pro?', a: 'Yes, use the Switch User screen to keep separate logins or kid-friendly profiles on the same FireStick or tablet.' }
    ]
  },
  'smart-tv': {
    category: 'smart-tv',
    h1: 'Smart TV IPTV Setup: Samsung Tizen & LG webOS Walkthroughs',
    title: 'Samsung Tizen & LG webOS Smart TV IPTV Setup: IBO Player & SmartOne | GlobalStreamHub',
    description: 'Direct Smart TV setup without a FireStick. Activate IBO Player Pro, SET IPTV, or Smart One IPTV on Samsung QLED and LG OLED TVs in 2 minutes.',
    keywords: 'samsung smart tv iptv, lg webos iptv app, ibo player activation, smartone iptv',
    overview: 'Watch 18,500+ 4K channels directly on Samsung QLED/OLED (Tizen OS) and LG OLED/NanoCell (webOS) televisions using only your TV remote—no external HDMI stick required. Activate IBO Player Pro, SET IPTV, or Smart One IPTV cleanly via web portal.',
    highlights: [
      'Zero Extra Cables or Boxes: Download IBO Player Pro, SET IPTV, or Smart One IPTV directly from the Samsung Smart Hub or LG Content Store.',
      'Native Panel Optimization: Plays 4K HDR10 feeds using LG α9/α11 and Samsung Neo Quantum internal hardware video pipelines.',
      'Memory Tip for Older TVs: If a 2017–2020 Smart TV runs low on RAM loading full global bouquets, contact WhatsApp support to trim your playlist to UK + USA + Sports.'
    ],
    faqs: [
      { q: 'Do I need a FireStick if I own a modern Samsung or LG Smart TV?', a: 'No—apps like IBO Player Pro, SET IPTV, and Smart One run natively inside Tizen and webOS. However, adding a FireStick 4K Max later unlocks our CBR TV App (2130837) and TiviMate.' },
      { q: 'Which Samsung & LG Smart TV player handles 4K HDR best?', a: 'IBO Player Pro offers the smoothest 4K HEVC engine and quickest Xtream portal loading on both LG OLED and Samsung Neo QLED TVs.' },
      { q: 'Should I plug an Ethernet cable into my Smart TV?', a: 'Whenever possible, yes—Smart TV built-in Wi-Fi adapters are often 2.4GHz or low-throughput, whereas Ethernet delivers full bandwidth for 60FPS sports.' }
    ]
  },
  'apple-tv': {
    category: 'apple',
    h1: 'Apple TV 4K, iPhone & iPad IPTV Setup Guide (IPTVX & iMPlayer)',
    title: 'Apple TV 4K, iPhone & iPad IPTV Setup Guide: IPTVX & iMPlayer | GlobalStreamHub',
    description: 'Stream 4K 60FPS live sports and Dolby Vision VOD on Apple TV 4K, iPhone, and iPad using IPTVX, iMPlayer, Snapp UHD, and Smarters Lite.',
    keywords: 'apple tv 4k iptv, iptvx setup, implayer apple tv, ios iptv app 4k',
    overview: 'Apple TV 4K, iPhone 15/16/17 Pro, iPad Pro, and Apple Silicon Macs offer some of the cleanest hardware video decoding via Metal / AVPlayer and VideoToolbox—supporting Dolby Vision cinema, Spatial Audio, Siri Remote gestures, and seamless iCloud playlist sync.',
    highlights: [
      'App Store Native Apps (No Sideloading): Install IPTVX, iMPlayer tvOS/iOS, Snapp IPTV 4K, or Smarters Player Lite directly from the official Apple App Store.',
      'iCloud Cross-Device Sync: Enter your Xtream login once on iPhone and sync favorites, continue-watching VOD progress, and custom groups automatically to Apple TV 4K.',
      'tvOS Match Frame Rate: Turn on Settings > Video and Audio > Match Content so UK 50Hz football and US 60Hz NFL feeds play with zero micro-judder.'
    ],
    faqs: [
      { q: 'Which Apple TV 4K IPTV app has the best Netflix-style interface?', a: 'IPTVX leads for Apple Top Shelf posters, Dolby Vision VOD, and iCloud sync, while iMPlayer tvOS adds 2x2 Quad Multi-Screen for watching 4 live sports channels together.' },
      { q: 'Can I paste my Xtream URL onto Apple TV without typing with the remote?', a: 'Yes! Keep your iPhone nearby and tap the Apple TV Keyboard prompt to paste Server URL, Username, and Password straight from WhatsApp or Email.' },
      { q: 'Does Smarters Player Lite cost anything on iPhone or iPad?', a: 'No, Smarters Player Lite is 100% free on the iOS App Store and includes Picture-in-Picture multitasking and AirPlay 2 casting.' }
    ]
  },
  'android': {
    category: 'android-tv',
    h1: 'Android TV, Google TV & NVIDIA Shield Pro IPTV Setup Guide',
    title: 'Android TV, Google TV & Nvidia Shield IPTV Setup (CBR TV 2130837) | GlobalStreamHub',
    description: 'Install CBR TV Official App (Downloader 2130837), TiviMate, and OTT Navigator on Nvidia Shield Pro, Chromecast with Google TV, Sony Bravia, and Xiaomi boxes.',
    keywords: 'android tv iptv, nvidia shield iptv setup, chromecast google tv iptv',
    overview: 'Android TV and Google TV hardware—especially Nvidia Shield TV Pro, Google TV Streamer, Chromecast 4K, Sony Bravia, TCL, and Hisense Google TVs—delivers native Google Play access to TiviMate, OTT Navigator, and our official CBR TV app (Downloader 2130837).',
    highlights: [
      'Nvidia Shield AI Upscaling: Pairs Hardware MediaCodec decoding inside TiviMate or CBR TV with Tegra X1+ neural sharpening on 1080p 50fps UK football broadcasts.',
      '1-Click Play Store Apps: Install Downloader by AFTVnews, TiviMate, or OTT Navigator directly from Google Play without developer cable workarounds.',
      'Official CBR TV App (Code 2130837): Includes custom Anti-ISP proxy routing and a pre-configured 4K sports EPG tailored for Virgin Media, BT, Sky, and North American ISPs.'
    ],
    faqs: [
      { q: 'Does CBR TV (Downloader code 2130837) run on Sony Bravia and Google TV?', a: 'Yes! Install "Downloader by AFTVnews" from Google Play on your TV, allow Unknown Apps for Downloader, and enter 2130837 to install CBR TV directly.' },
      { q: 'Which player is fastest on Nvidia Shield TV Pro?', a: 'CBR TV App (2130837) offers zero-config Anti-ISP routing, while TiviMate Pro and OTT Navigator offer the deepest EPG and multi-view customization.' },
      { q: 'How do I fix 50Hz judder on Google TV?', a: 'Enable "Match content frame rate" inside Google TV Display & Sound settings and enable Auto Frame Rate inside TiviMate or CBR TV playback preferences.' }
    ]
  },
  'pc-web': {
    category: 'pc-web',
    h1: 'Windows PC, Mac & Web Browser 4K IPTV Player Setup Guide',
    title: 'PC, Mac & Web Browser 4K IPTV Setup Guide: CBR TV Desktop & VLC | GlobalStreamHub',
    description: 'Download CBR TV Desktop for Windows, macOS, and Linux, or watch 18,500+ channels directly in Chrome, Edge, Safari, and VLC Player.',
    keywords: 'webtv iptv player, cbr tv desktop, watch iptv in browser, vlc iptv playlist, pc iptv 4k',
    overview: 'Stream all 18,500+ live channels and 65,000+ movies on Windows 11/10, macOS (Apple Silicon M1–M4 & Intel), Linux, and Chromebooks—either natively via our dedicated CBR TV Desktop app, inside any browser with WebTV, or via open-source VLC Media Player.',
    highlights: [
      'Native CBR TV Desktop App: Dedicated installers for Windows (.exe), macOS Apple Silicon/Intel (.dmg), and Linux with full 7-day EPG and hardware GPU decoding.',
      'Zero-Install WebTV Player: Open webtv.iptvsmarters.com in Chrome, Edge, or Safari to stream immediately on locked work laptops or Chromebooks.',
      'VLC Media Player (M3U Plus): Open Network Stream (Ctrl+N / Cmd+N) with custom caching (1500ms+) and Ctrl+L channel search.'
    ],
    faqs: [
      { q: 'Which option gives the best EPG and 4K quality on Windows 11 or Mac?', a: 'Download our official CBR TV Desktop client from the /setup/cbr-tv-desktop/ page for native DXVA2/VideoToolbox GPU decoding and a full 7-day TV guide.' },
      { q: 'Can I watch IPTV in Chrome or Safari without installing software?', a: 'Yes! Use the StreamUK WebTV browser portal—enter your Username and Password in Chrome, Edge, or Safari to stream in under 30 seconds.' },
      { q: 'Why does my Mac or Windows laptop fan spin up on 4K streams?', a: 'Enable Hardware-Accelerated Decoding inside CBR TV Desktop, Smarters, or VLC so the GPU handles HEVC 4K decoding instead of the CPU.' }
    ]
  },
  'formuler-mag': {
    category: 'formuler-mag',
    h1: 'Formuler (MyTVOnline 3) & MAG Box Stalker Portal Setup Guide',
    title: 'Formuler Z11 MyTVOnline 3 & MAG Box Stalker Portal IPTV Setup | GlobalStreamHub',
    description: 'Connect Formuler Z11 Pro Max (MOL3) and MAG 524/424/322 set-top boxes with hardware Stalker Portal MAC registration and 4K catch-up.',
    keywords: 'formuler mytvonline3 setup, mag box stalker portal, formuler z11 iptv',
    overview: 'Dedicated Linux and hybrid IPTV receivers—led by Formuler Z11 Pro Max (MyTVOnline 3), Z10/Z Mini, and Infomir MAG 524/424/322 boxes—deliver hardware-first channel zapping, dedicated Guide/REC remote buttons, and rock-solid Ethernet reliability.',
    highlights: [
      'Formuler MyTVOnline 3 (MOL3): Connect via Xtream Codes API for fastest VOD search and multi-portal support, plus USB 3.0 live pause/rewind and scheduled DVR recording.',
      'Infomir MAG Stalker Middleware: Register your 00:1A:79:... MAC address during checkout and enter Portal 1 URL (http://uk-premium.streamdns.me:8080/c) for traditional cable-box operation.',
      'Formuler Audio Optimizer: Install the free Audio Optimizer app from Formuler Market to decode all AC3/DTS cinema tracks cleanly.'
    ],
    faqs: [
      { q: 'Should Formuler Z11 users choose Xtream Codes API or Stalker MAC Portal?', a: 'Always choose Xtream Codes API inside MyTVOnline 3—it loads 18,500+ channels and 65,000+ VOD posters faster and remains portable across phones or FireSticks.' },
      { q: 'How do I activate a MAG 254, 322, 424, or 524 box?', a: 'Send your hardware MAC address (00:1A:79:...) from the underside label via WhatsApp/checkout, enter Portal 1 URL ending in /c inside System Settings > Portals, and restart the portal.' },
      { q: 'Can older MAG 254 boxes decode 4K HEVC streams?', a: 'Older MAG 254 units are 1080p Full HD receivers; use 1080p 60fps feeds on MAG 254 and reserve 4K UHD streams for MAG 424/524 or Formuler Z10/Z11.' }
    ]
  }
};

const ROUTE_METADATA = {
  '/ukbestiptv': {
    title: 'Why We Are the Best UK IPTV Subscription in 2026/27: CBR TV App & 4K Streaming',
    description: 'Discover why thousands of British households rate GlobalStreamHub as the #1 UK IPTV subscription. CBR TV app (Downloader: 2130837), Anti-ISP proxy layer & 380 EPL games in 4K.',
    keywords: 'ukbestiptv, best iptv uk, best uk iptv subscription, cbr tv app, cbr tv downloader 2130837, anti freeze iptv uk, premier league 4k'
  },
  '/blog/ukbestiptv': {
    title: 'UK IPTV Speed & Anti-ISP Throttling Benchmark 2026/27: Virgin Media, BT & Sky Lab Report',
    h1: 'UK IPTV Speed & Anti-ISP Throttling Benchmark 2026/27: Virgin Media, BT & Sky Lab Report',
    description: 'Independent 2026/27 UK engineering benchmark comparing Equinix LD4/LD8 routing, Virgin Media Web Safe vs BT Smart Hub 2 DPI throttling, CBR TV (Downloader 2130837) packet loss, and 3pm Premier League 4K UHD bitrates.',
    keywords: 'uk iptv speed benchmark, virgin media iptv throttling fix, bt smart hub 2 iptv latency, cbr tv downloader 2130837 benchmark'
  },
  '/usabestiptv': {
    title: 'Why We Are the Best USA IPTV Subscription in 2026/27: CBR TV App, NFL RedZone & 4K',
    description: 'Discover why over 42,000 Americans rate GlobalStreamHub as the #1 USA IPTV subscription. CBR TV app (Downloader: 2130837), Anti-ISP proxy, NFL RedZone, Peacock 4K & zero blackouts.',
    keywords: 'usabestiptv, best iptv usa, best usa iptv subscription, cbr tv app, nfl sunday ticket iptv, nfl redzone 4k, peacock 4k stream, downloader code 2130837'
  },
  '/blog/usabestiptv': {
    title: 'USA IPTV Review & Cord-Cutting Cost Audit 2026/27: NFL RedZone, NBA & Comcast/AT&T Latency',
    h1: 'USA IPTV Review & Cord-Cutting Cost Audit 2026/27: NFL RedZone, NBA & Comcast/AT&T Latency',
    description: 'Complete 2026/27 USA streaming cost breakdown and ISP latency audit. Compare YouTube TV + NFL Sunday Ticket ($820+/yr) against GlobalStreamHub CBR TV (Downloader 2130837) across Xfinity, AT&T Fiber & Verizon Fios nodes.',
    keywords: 'usa iptv review 2026, youtube tv vs iptv cost audit, nfl redzone 4k latency test, comcast xfinity iptv buffering fix, usabestiptv benchmark'
  },
  '/europemoststableiptv': {
    title: 'Why We Are the Most Stable European IPTV Subscription in 2026/27: CBR TV App & 4K Streaming • GlobalStreamHub',
    description: 'Discover why European streamers choose GlobalStreamHub as the most stable European IPTV subscription. CBR TV app (Downloader: 2130837), Frankfurt & Amsterdam edge nodes, UCL 4K, Sky Sport, Canal+, Movistar & zero buffering.',
    keywords: 'europemoststableiptv, europe most stable iptv, best european iptv, iptv europe, cbr tv app, downloader code 2130837, champions league 4k iptv, anti freeze iptv europe'
  },
  '/blog/europemoststableiptv': {
    title: 'European IPTV Stability & Edge Relay Report 2026/27: Frankfurt DE-CIX & Amsterdam AMS-IX Uptime',
    h1: 'European IPTV Stability & Edge Relay Report 2026/27: Frankfurt DE-CIX & Amsterdam AMS-IX Uptime',
    description: 'Multi-country European technical audit across Germany, France, Spain, Italy & the Netherlands. See real DE-CIX Frankfurt & AMS-IX Amsterdam telemetry on Sky Bundesliga UHD, Canal+ 4K, Movistar LaLiga, and DAZN Italia.',
    keywords: 'europe most stable iptv benchmark, frankfurt amsterdam iptv cdn latency, sky bundesliga 4k iptv test, canal plus movistar 4k uptime'
  },
  '/arabicbestiptv': {
    title: 'Why We Are the Best Arabic & Middle East IPTV in 2026/27: CBR TV App, beIN Sports 4K & Shahid VIP • GlobalStreamHub',
    description: 'Discover why thousands across Saudi Arabia, UAE, Qatar, Kuwait, Egypt & the diaspora choose GlobalStreamHub. CBR TV app (Downloader: 2130837), Anti-ISP proxy, beIN Sports 4K, SSC Saudi League & Shahid VIP.',
    keywords: 'arabicbestiptv, best arabic iptv, middle east iptv, bein sports 4k iptv, ssc sports saudi league, shahid vip iptv, cbr tv app, downloader code 2130837'
  },
  '/blog/arabicbestiptv': {
    title: 'Middle East & Diaspora Arabic IPTV Network Guide 2026/27: beIN 4K, SSC & MBC Bitrate Audit',
    h1: 'Middle East & Diaspora Arabic IPTV Network Guide 2026/27: beIN 4K, SSC & MBC Bitrate Audit',
    description: 'Technical network audit for viewers in Saudi Arabia, UAE, Qatar, Kuwait, Egypt, and Arab expats in Europe & North America. Full benchmarks for beIN SPORTS 4K, SSC Saudi Pro League, Shahid VIP & CBR TV code 2130837.',
    keywords: 'arabicbestiptv network benchmark, bein sports 4k bitrate iptv, ssc saudi pro league live stream, arabic iptv usa uk europe expats'
  },
  '/setup': {
    title: 'IPTV Setup Guides & Tutorials: FireStick, Smart TV, Apple TV & PC • GlobalStreamHub',
    h1: 'Complete Device Setup Hub & Verified Downloader Shortcodes (2026)',
    description: 'Easy 2-minute step-by-step setup guides for Amazon FireStick 4K Max, CBR TV App (Code: 2130837), TiviMate, Smart TV, Apple TV and Android.',
    keywords: 'iptv setup guide, firestick iptv tutorial, tivimate setup, cbr tv downloader code 2130837'
  },
  '/free-trial': {
    title: 'IPTV Free Trial: Instant 24-Hour VIP Test Pass (No Credit Card) • GlobalStreamHub',
    h1: 'Instant 24-Hour 4K IPTV Free Trial Pass (No Credit Card Required)',
    description: 'Claim your 100% free 24-hour VIP test pass with instant automated delivery in under 10 seconds. Full access to 18,500+ channels and 65,000+ VODs.',
    keywords: 'iptv free trial, iptv 24h free trial, free iptv test, instant iptv trial, best iptv free trial no credit card'
  },
  '/pricing': {
    title: 'IPTV Pricing & Subscription Plans: 1, 3, 6 & 12 Month 4K Passes • GlobalStreamHub',
    h1: '4K IPTV Subscription Plans & Multi-Room Pricing (2026)',
    description: 'Transparent pricing for high-performance 4K IPTV: £11.99/month or £54.99/year. 18,500+ channels, 65,000+ VODs, Anti-Freeze v9.8, instant activation.',
    keywords: 'iptv pricing, cheap iptv subscription, buy iptv 12 months, buy 4k iptv pass'
  },
  '/channels': {
    title: '18,500+ Live Channels List: UK, USA, Canada, Sports & Global • GlobalStreamHub',
    h1: 'Global 4K Live TV Channel Matrix (18,500+ Channels & 65,000+ VODs)',
    description: 'Browse the complete 2026 channel catalog: Sky Sports 4K, TNT Sports, NBC Peacock, TSN, Sportsnet, international channels from 80+ countries.',
    keywords: 'iptv channel list, uk live channels, sports iptv channels, sky sports channel line up'
  },
  '/sports': {
    title: 'Live Sports Schedule & Fixtures: Premier League, Champions League, UFC & F1 in 4K',
    h1: 'Live Sports Fixtures & 4K UHD Matchday Broadcast Schedule',
    description: 'Real-time updated sports matchday schedule: kickoff times, broadcast channels, and 4K UHD streams for Premier League, UEFA Champions League, and UFC.',
    keywords: 'live sports schedule iptv, premier league fixtures 4k, live matchday stream, champions league kickoff times'
  },
  '/speed-test': {
    title: 'IPTV Streaming Speed Test & Network Diagnostics Tool • GlobalStreamHub',
    h1: '4K IPTV Streaming Speed Test & 10Gbps Edge CDN Diagnostics',
    description: 'Test your broadband download speed, jitter, and ping directly to our London, Frankfurt, and New York streaming CDN clusters for 4K streaming readiness.',
    keywords: 'iptv speed test, broadband speed test streaming, 4k streaming speed check'
  },
  '/faq': {
    title: 'Frequently Asked Questions (FAQ) & Knowledge Base • GlobalStreamHub VIP',
    h1: 'Frequently Asked Questions: IPTV Setup, ISP Anti-Throttling & Billing',
    description: 'Find instant answers to common questions about IPTV setup, ISP block bypassing, payment options, device compatibility, and subscription management.',
    keywords: 'iptv faq, iptv questions, how does iptv work, iptv customer support'
  },
  '/blog': {
    title: 'IPTV Knowledge Base, Streaming Guides & Analysis • GlobalStreamHub VIP',
    h1: 'IPTV Knowledge Base, Match Previews & 4K Streaming Guides (2026/27)',
    description: 'Expert IPTV tutorials, device setup walkthroughs, live sports 4K streaming guides, and anti-buffering masterclasses from the GlobalStreamHub engineering team.',
    keywords: 'iptv blog, iptv guides, best iptv setup tutorials, 4k streaming guides'
  }
};

// All 84 canonical subpages matching public/sitemap.xml 1:1
const CANONICAL_ROUTES = [
  '/blog',
  '/ukbestiptv',
  '/blog/ukbestiptv',
  '/usabestiptv',
  '/blog/usabestiptv',
  '/europemoststableiptv',
  '/blog/europemoststableiptv',
  '/arabicbestiptv',
  '/blog/arabicbestiptv',
  '/uk-iptv',
  '/usa-iptv',
  '/canada-iptv',
  '/ireland-iptv',
  '/germany-iptv',
  '/france-iptv',
  '/spain-iptv',
  '/italy-iptv',
  '/netherlands-iptv',
  '/europe-iptv',
  '/setup',
  '/setup/cbr-tv',
  '/setup/cbr-tv-desktop',
  '/setup/firestick',
  '/setup/tivimate',
  '/setup/smarters',
  '/setup/smart-tv',
  '/setup/apple-tv',
  '/setup/android',
  '/setup/pc-web',
  '/setup/formuler-mag',
  '/setup/firestick-tivimate',
  '/setup/firestick-smarters-pro',
  '/setup/firestick-implayer',
  '/setup/firestick-xciptv',
  '/setup/android-tv-tivimate',
  '/setup/android-tv-smarters-pro',
  '/setup/android-tv-ott-navigator',
  '/setup/apple-tv-iptvx',
  '/setup/apple-tv-implayer',
  '/setup/apple-tv-snapp-uhd',
  '/setup/apple-ios-smarters-lite',
  '/setup/apple-ios-implayer',
  '/setup/smart-tv-ibo-player',
  '/setup/smart-tv-set-iptv',
  '/setup/smart-tv-smart-one',
  '/setup/formuler-mytvonline3',
  '/setup/mag-box-stalker',
  '/setup/windows-mac-smarters',
  '/setup/webtv-browser-player',
  '/setup/vlc-media-player',
  '/blog/who-will-win-premier-league-title-race-prediction-4k-streaming-guide',
  '/blog/who-will-win-uefa-champions-league-2026-2027-predictions-streaming-guide',
  '/blog/la-liga-el-clasico-2026-2027-title-race-real-madrid-barcelona-streaming-guide',
  '/blog/serie-a-scudetto-race-inter-napoli-juventus-2026-2027-streaming-guide',
  '/blog/bundesliga-title-race-bayern-leverkusen-dortmund-2026-2027-streaming-guide',
  '/blog/premier-league-top-four-race-amorim-man-united-alonso-chelsea-streaming-guide',
  '/blog/how-to-watch-premier-league-3pm-blackout-4k-uhd',
  '/blog/ultimate-amazon-firestick-4k-iptv-setup-guide-2026',
  '/blog/how-to-fix-iptv-buffering-isp-throttling-virgin-bt-sky',
  '/blog/how-to-set-up-tivimate-premium-xtream-codes-android-tv',
  '/blog/how-to-watch-sky-sports-plus-tnt-sports-efl-championship-4k',
  '/blog/ultimate-guide-streaming-ppv-boxing-ufc-events-4k',
  '/blog/how-to-watch-formula-1-f1-grand-prix-live-4k-uhd',
  '/blog/august-2026-channel-expansion-45-new-4k-hdr-feeds',
  '/blog/usa-canada-sports-streaming-nfl-nhl-nba-mlb-guide',
  '/blog/nfl-sunday-ticket-redzone-4k-streaming-guide-no-blackouts',
  '/blog/2026-4k-uhd-cinema-vod-movies-boxsets-release-schedule',
  '/blog/best-iptv-player-apps-apple-tv-4k-iphone-ipad-guide',
  '/blog/setup-guide-iptv-smarters-samsung-tizen-lg-webos',
  '/blog/top-5-best-streaming-devices-iptv-services-2026',
  '/blog/iptv-vs-traditional-cable-tv-cost-breakdown-cord-cutting-2026',
  '/blog/formuler-z11-pro-max-mag-box-setup-mytvonline3-guide',
  '/blog/how-to-spot-iptv-scams-and-fake-free-trials-in-2026',
  '/blog/iptv-vs-real-debrid-stremio-live-sports-comparison-2026',
  '/blog/how-to-disable-virgin-media-bt-sky-broadband-isp-blocks-iptv',
  '/blog/best-iptv-players-firestick-tivimate-implayer-smarters-xciptv-comparison',
  '/blog/best-iptv-service-uk-expats-watch-uk-tv-spain-cyprus-abroad',
  '/blog/how-to-watch-uefa-champions-league-live-stream-4k-uhd-uk',
  '/free-trial',
  '/pricing',
  '/channels',
  '/sports',
  '/speed-test',
  '/faq'
];

function getBlogCanonicalUrl(slug) {
  const benchmarkMap = {
    'blog-ukbestiptv-benchmark': '/blog/ukbestiptv/',
    'blog-usabestiptv-benchmark': '/blog/usabestiptv/',
    'blog-europemoststableiptv-benchmark': '/blog/europemoststableiptv/',
    'blog-arabicbestiptv-benchmark': '/blog/arabicbestiptv/',
  };
  if (benchmarkMap[slug]) return benchmarkMap[slug];
  if (['ukbestiptv', 'usabestiptv', 'europemoststableiptv', 'arabicbestiptv'].includes(slug)) {
    return `/${slug}/`;
  }
  return `/blog/${slug}/`;
}

function renderBlogArticleSections(post) {
  const parts = [];
  if (post.author) {
    parts.push(`<p style="font-size:13px;color:#94a3b8;margin-bottom:1.25rem;">By <strong style="color:#e2e8f0;">${escapeHtml(post.author.name)}</strong> (${escapeHtml(post.author.role)}) • Updated ${escapeHtml(post.date)} • ${escapeHtml(post.readTime)}</p>`);
  }
  if (post.content?.summary) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.35rem;font-weight:700;color:#ffffff;margin-bottom:0.65rem;">Executive Summary</h2><p style="color:#cbd5e1;line-height:1.7;">${escapeHtml(post.content.summary)}</p></section>`);
  }
  if (Array.isArray(post.content?.keyTakeaways) && post.content.keyTakeaways.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.25rem;font-weight:700;color:#ffffff;margin-bottom:0.65rem;">Key Takeaways</h2><ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${post.content.keyTakeaways.map(item => `<li style="margin-bottom:0.35rem;">${escapeHtml(item)}</li>`).join('')}</ul></section>`);
  }
  if (Array.isArray(post.content?.sections)) {
    for (const sec of post.content.sections) {
      let secHtml = `<section style="margin-bottom:1.75rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.4rem;">${escapeHtml(sec.heading)}</h2>`;
      if (sec.subheading) {
        secHtml += `<h3 style="font-size:1.05rem;font-weight:600;color:#e2e8f0;margin:0 0 0.6rem 0;">${escapeHtml(sec.subheading)}</h3>`;
      }
      if (Array.isArray(sec.body)) {
        secHtml += sec.body.map(p => `<p style="color:#cbd5e1;line-height:1.7;margin:0 0 0.75rem 0;">${escapeHtml(p)}</p>`).join('');
      }
      if (Array.isArray(sec.listItems) && sec.listItems.length > 0) {
        secHtml += `<ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${sec.listItems.map(li => `<li style="margin-bottom:0.35rem;">${escapeHtml(li)}</li>`).join('')}</ul>`;
      }
      if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)) {
        secHtml += `<table style="width:100%;border-collapse:collapse;margin:1rem 0;font-size:14px;color:#cbd5e1;"><thead><tr>${sec.table.headers.map(h => `<th style="text-align:left;padding:8px;border-bottom:1px solid #334155;color:#ffffff;">${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map(row => `<tr>${row.map(cell => `<td style="padding:8px;border-bottom:1px solid #1e293b;">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      }
      if (sec.tipBox) {
        secHtml += `<p style="padding:0.75rem 1rem;border-left:3px solid #38bdf8;background:rgba(15,23,42,0.7);color:#e2e8f0;margin-top:0.75rem;">${escapeHtml(sec.tipBox)}</p>`;
      }
      secHtml += `</section>`;
      parts.push(secHtml);
    }
  }
  if (Array.isArray(post.content?.faq) && post.content.faq.length > 0) {
    parts.push(`<section style="margin-bottom:1.75rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#ffffff;margin-bottom:0.75rem;">Frequently Asked Questions</h2>${post.content.faq.map(f => `<div style="margin-bottom:1rem;"><h3 style="font-size:1.05rem;font-weight:700;color:#e2e8f0;margin:0 0 0.25rem 0;">${escapeHtml(f.q)}</h3><p style="color:#cbd5e1;line-height:1.65;margin:0;">${escapeHtml(f.a)}</p></div>`).join('')}</section>`);
  }
  return parts.join('\n');
}

function renderRegionalSections(reg) {
  const parts = [];
  if (reg.heroLead) {
    parts.push(`<p style="color:#cbd5e1;line-height:1.7;margin-bottom:1.25rem;">${escapeHtml(reg.heroLead)}</p>`);
  }
  if (reg.serverNode) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.5rem;">Dedicated ${escapeHtml(reg.countryName)} Streaming Edge Infrastructure</h2><p style="color:#cbd5e1;line-height:1.65;">Primary CDN Node: <strong>${escapeHtml(reg.serverNode.city)}</strong> (${escapeHtml(reg.serverNode.facility)}) • Average Regional Latency: <strong>${reg.serverNode.pingMs} ms</strong> • Dedicated Capacity: <strong>${reg.serverNode.bandwidthGbps} Gbps</strong>.</p>${Array.isArray(reg.majorCities) ? `<p style="color:#94a3b8;margin-top:0.4rem;">Optimized 4K routing across major metros: ${escapeHtml(reg.majorCities.join(', '))}.</p>` : ''}</section>`);
  }
  if (reg.cableSavings) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#ffffff;margin-bottom:0.5rem;">Annual Cable &amp; Satellite Savings in ${escapeHtml(reg.countryName)}</h2><p style="color:#cbd5e1;line-height:1.65;">Replace ${escapeHtml(reg.cableSavings.cableProvider)} (${escapeHtml(reg.cableSavings.cableAnnualCost)}) with GlobalStreamHub 4K VIP (${escapeHtml(reg.cableSavings.streamUkAnnualCost)}) and save <strong>${escapeHtml(reg.cableSavings.savingsPercentage)}</strong> every year. Includes ${escapeHtml(reg.cableSavings.cableIncludes)}.</p></section>`);
  }
  if (Array.isArray(reg.sportsHighlights) && reg.sportsHighlights.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.75rem;">${escapeHtml(reg.countryName)} Live Sports &amp; Channel Highlights</h2>${reg.sportsHighlights.map(item => `<article style="margin-bottom:1rem;"><h3 style="font-size:1.08rem;font-weight:700;color:#ffffff;margin:0 0 0.25rem 0;">${escapeHtml(item.title)} (${escapeHtml(item.badge)})</h3><p style="color:#cbd5e1;line-height:1.65;margin:0 0 0.25rem 0;">${escapeHtml(item.description)}</p><p style="color:#94a3b8;font-size:13px;margin:0;">Included Feeds: ${escapeHtml((item.channels || []).join(' • '))}</p></article>`).join('')}</section>`);
  }
  if (reg.ispBypass && Array.isArray(reg.ispBypass.steps)) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#ffffff;margin-bottom:0.5rem;">${escapeHtml(reg.ispBypass.title)}</h2><p style="color:#cbd5e1;line-height:1.65;margin-bottom:0.75rem;">${escapeHtml(reg.ispBypass.subtitle)}</p><ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${reg.ispBypass.steps.map(s => `<li style="margin-bottom:0.5rem;"><strong>${escapeHtml(s.provider)} (${escapeHtml(s.filterName)}):</strong> ${escapeHtml(s.action)}</li>`).join('')}</ul></section>`);
  }
  if (Array.isArray(reg.reviews) && reg.reviews.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.75rem;">Verified Subscriber Reviews in ${escapeHtml(reg.countryName)}</h2>${reg.reviews.map(r => `<blockquote style="margin:0 0 0.9rem 0;padding:0.75rem 1rem;background:rgba(15,23,42,0.55);border-left:3px solid #38bdf8;"><p style="color:#cbd5e1;margin:0 0 0.25rem 0;">“${escapeHtml(r.reviewText)}”</p><footer style="color:#94a3b8;font-size:13px;">— ${escapeHtml(r.name)}, ${escapeHtml(r.location)} (${escapeHtml(r.verifiedPlan)})</footer></blockquote>`).join('')}</section>`);
  }
  if (Array.isArray(reg.faqs) && reg.faqs.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#ffffff;margin-bottom:0.75rem;">${escapeHtml(reg.countryName)} IPTV Questions &amp; Answers</h2>${reg.faqs.map(f => `<div style="margin-bottom:0.9rem;"><h3 style="font-size:1.05rem;font-weight:700;color:#e2e8f0;margin:0 0 0.25rem 0;">${escapeHtml(f.q)}</h3><p style="color:#cbd5e1;line-height:1.65;margin:0;">${escapeHtml(f.a)}</p></div>`).join('')}</section>`);
  }
  return parts.join('\n');
}

function renderSetupGuideSections(guide, desktopDownloads = []) {
  const parts = [];
  parts.push(`<p style="color:#cbd5e1;line-height:1.7;margin-bottom:1rem;">${escapeHtml(guide.summary)}</p>`);
  const specBits = [
    `Player: ${guide.playerName}`,
    `Device: ${guide.deviceCategoryLabel}`,
    `Setup Time: ${guide.timeEstimate}`,
    `Difficulty: ${guide.difficulty}`,
    guide.downloaderCode ? `Downloader Shortcode: ${guide.downloaderCode}` : null,
  ].filter(Boolean);
  parts.push(`<p style="color:#94a3b8;font-size:14px;margin-bottom:1.25rem;">${escapeHtml(specBits.join(' • '))}</p>`);

  if (guide.slug === 'cbr-tv-desktop' && desktopDownloads.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.6rem;">Official CBR TV Desktop Installers</h2><ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${desktopDownloads.map(d => `<li style="margin-bottom:0.45rem;"><strong>${escapeHtml(d.osLabel)} (${escapeHtml(d.architecture)}):</strong> ${escapeHtml(d.fileName)} (${escapeHtml(d.fileSize)}) — ${escapeHtml(d.requirements)}</li>`).join('')}</ul></section>`);
  }

  if (Array.isArray(guide.pros) && guide.pros.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.25rem;font-weight:700;color:#ffffff;margin-bottom:0.5rem;">Why Use ${escapeHtml(guide.playerName)}</h2><ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${guide.pros.map(p => `<li style="margin-bottom:0.35rem;">${escapeHtml(p)}</li>`).join('')}</ul></section>`);
  }

  if (Array.isArray(guide.steps) && guide.steps.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.75rem;">Step-by-Step Installation Instructions</h2><ol style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${guide.steps.map(s => `<li style="margin-bottom:0.85rem;"><strong style="color:#ffffff;">${escapeHtml(s.title)}:</strong> ${escapeHtml(s.description)}${(s.tip || s.proTip) ? ` <em>Tip: ${escapeHtml(s.tip || s.proTip)}</em>` : ''}</li>`).join('')}</ol></section>`);
  }

  if (Array.isArray(guide.recommendedSettings) && guide.recommendedSettings.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.25rem;font-weight:700;color:#ffffff;margin-bottom:0.5rem;">Optimal 4K Sports Playback Settings</h2><ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${guide.recommendedSettings.map(rs => `<li style="margin-bottom:0.4rem;"><strong>${escapeHtml(rs.setting)}:</strong> ${escapeHtml(rs.value || rs.recommendedValue || '')} — ${escapeHtml(rs.explanation || rs.reason || '')}</li>`).join('')}</ul></section>`);
  }

  if (Array.isArray(guide.faqs) && guide.faqs.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#ffffff;margin-bottom:0.75rem;">${escapeHtml(guide.playerName)} Setup FAQs</h2>${guide.faqs.map(f => `<div style="margin-bottom:0.85rem;"><h3 style="font-size:1.05rem;font-weight:700;color:#e2e8f0;margin:0 0 0.25rem 0;">${escapeHtml(f.q)}</h3><p style="color:#cbd5e1;line-height:1.65;margin:0;">${escapeHtml(f.a)}</p></div>`).join('')}</section>`);
  }
  return parts.join('\n');
}

function renderSetupHubSections({ hubKey, allGuides, categories, shortcodes, ispTips }) {
  const hubInfo = hubKey ? SETUP_HUB_META[hubKey] : null;
  const matchingGuides = hubInfo
    ? allGuides.filter(g => {
        if (hubInfo.filterTerm) {
          const term = hubInfo.filterTerm.toLowerCase();
          return g.slug.toLowerCase().includes(term) || g.playerName.toLowerCase().includes(term) || g.title.toLowerCase().includes(term);
        }
        return g.deviceCategory === hubInfo.category || g.isOfficialApp;
      })
    : allGuides;

  const categoryMeta = hubInfo ? categories.find(c => c.id === hubInfo.category) : null;
  const parts = [];

  if (hubInfo?.overview) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.5rem;">Platform Architecture &amp; 4K Playback Overview</h2><p style="color:#cbd5e1;line-height:1.7;margin:0 0 0.75rem 0;">${escapeHtml(hubInfo.overview)}</p>${Array.isArray(hubInfo.highlights) ? `<ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${hubInfo.highlights.map(h => `<li style="margin-bottom:0.4rem;">${escapeHtml(h)}</li>`).join('')}</ul>` : ''}</section>`);
  }

  if (categoryMeta) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.25rem;font-weight:700;color:#38bdf8;margin-bottom:0.5rem;">Supported ${escapeHtml(categoryMeta.name)} Hardware</h2><p style="color:#cbd5e1;line-height:1.65;">Compatible models: ${escapeHtml((categoryMeta.devices || []).join(', '))}. Official CBR TV App Downloader Code: <strong>2130837</strong>.</p></section>`);
  }

  parts.push(`<section style="margin-bottom:1.75rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#ffffff;margin-bottom:0.75rem;">${hubInfo ? `Available Walkthroughs (${matchingGuides.length})` : `All Supported Device Setup Guides (${matchingGuides.length})`}</h2><div style="display:grid;gap:0.9rem;">${matchingGuides.map(g => `<article style="padding:0.9rem 1rem;border-radius:10px;background:rgba(15,23,42,0.6);border:1px solid rgba(255,255,255,0.08);"><h3 style="font-size:1.05rem;font-weight:700;margin:0 0 0.35rem 0;"><a href="/setup/${escapeHtml(g.slug)}/" style="color:#38bdf8;text-decoration:none;">${escapeHtml(g.title)}</a></h3><p style="color:#cbd5e1;font-size:14px;line-height:1.6;margin:0 0 0.35rem 0;">${escapeHtml(g.summary)}</p><p style="color:#94a3b8;font-size:12px;margin:0;">Player: ${escapeHtml(g.playerName)} • Time: ${escapeHtml(g.timeEstimate)}${g.downloaderCode ? ` • Downloader Code: ${escapeHtml(g.downloaderCode)}` : ''}</p></article>`).join('')}</div></section>`);

  if (Array.isArray(hubInfo?.faqs) && hubInfo.faqs.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.75rem;">Frequently Asked Questions</h2>${hubInfo.faqs.map(f => `<div style="margin-bottom:0.9rem;"><h3 style="font-size:1.05rem;font-weight:700;color:#e2e8f0;margin:0 0 0.25rem 0;">${escapeHtml(f.q)}</h3><p style="color:#cbd5e1;line-height:1.65;margin:0;">${escapeHtml(f.a)}</p></div>`).join('')}</section>`);
  }

  if (Array.isArray(shortcodes) && shortcodes.length > 0 && (!hubKey || hubKey === 'firestick' || hubKey === 'android' || hubKey === 'tivimate' || hubKey === 'smarters')) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.25rem;font-weight:700;color:#38bdf8;margin-bottom:0.6rem;">Verified Downloader Shortcodes</h2><ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${shortcodes.map(sc => `<li style="margin-bottom:0.35rem;"><strong>${escapeHtml(sc.name)}</strong> — Code: <strong style="color:#ffffff;">${escapeHtml(sc.code)}</strong> (${escapeHtml(sc.device)})</li>`).join('')}</ul></section>`);
  }

  if (!hubKey && Array.isArray(ispTips) && ispTips.length > 0) {
    parts.push(`<section style="margin-bottom:1.5rem;"><h2 style="font-size:1.25rem;font-weight:700;color:#ffffff;margin-bottom:0.6rem;">Broadband Router Optimization &amp; Anti-Throttling Settings</h2><ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">${ispTips.map(isp => `<li style="margin-bottom:0.45rem;"><strong>${escapeHtml(isp.ispName)} (${escapeHtml(isp.blockingFeature)}):</strong> ${escapeHtml(isp.howToDisable)} Recommended DNS: ${escapeHtml(isp.recommendedDns)}</li>`).join('')}</ul></section>`);
  }

  return parts.join('\n');
}

function buildStaticSemanticHtml({ h1, description, canonicalUrl, breadcrumbs, bodyHtml, extraFooterLinks = [] }) {
  const breadcrumbLinks = breadcrumbs
    .map((b, i) => `<a href="${escapeHtml(b.item)}" style="color:#38bdf8;text-decoration:none;">${escapeHtml(b.name)}</a>${i < breadcrumbs.length - 1 ? ' <span style="color:#64748b;">/</span> ' : ''}`)
    .join('');

  const footerLinks = [
    { href: '/', label: 'Home' },
    { href: '/free-trial/', label: '24h Free Trial' },
    { href: '/pricing/', label: 'Pricing Plans' },
    { href: '/channels/', label: '18,500+ Channels' },
    { href: '/sports/', label: 'Live Sports' },
    { href: '/setup/', label: 'Setup Guides' },
    { href: '/setup/firestick/', label: 'FireStick Hub' },
    { href: '/blog/', label: 'Streaming Guides' },
    ...extraFooterLinks
  ];

  return `<main style="min-height:100vh;width:100%;background-color:#060814;color:#f8fafc;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:2.5rem 1.5rem;box-sizing:border-box;">
        <div style="max-width:960px;margin:0 auto;">
          <nav aria-label="Breadcrumb" style="font-size:13px;color:#94a3b8;margin-bottom:1.25rem;">${breadcrumbLinks}</nav>
          <h1 style="font-size:clamp(1.75rem,3vw,2.5rem);font-weight:800;line-height:1.2;margin:0 0 1rem 0;color:#ffffff;">${escapeHtml(h1)}</h1>
          <p style="font-size:1.05rem;line-height:1.65;color:#e2e8f0;margin:0 0 1.25rem 0;">${escapeHtml(description)}</p>
          ${bodyHtml || ''}
          <div style="margin-top:1.75rem;padding:1rem 1.25rem;border:1px solid rgba(56,189,248,0.25);border-radius:12px;background:rgba(15,23,42,0.65);font-size:14px;color:#94a3b8;">
            Official CBR TV App Downloader Code: <strong style="color:#38bdf8;">2130837</strong> • TiviMate Code: <strong style="color:#38bdf8;">289018</strong> • Canonical URL: <a href="${escapeHtml(canonicalUrl)}" style="color:#38bdf8;">${escapeHtml(canonicalUrl)}</a>
          </div>
          <nav aria-label="Primary Navigation" style="display:flex;flex-wrap:wrap;gap:14px;margin-top:1.5rem;font-size:14px;">
            ${footerLinks.map(l => `<a href="${escapeHtml(l.href)}" style="color:#38bdf8;text-decoration:none;">${escapeHtml(l.label)}</a>`).join('\n            ')}
          </nav>
        </div>
      </main>`;
}

function buildAliasCanonicalHtml(targetCanonicalUrl, readableTitle) {
  const safeUrl = escapeHtml(targetCanonicalUrl);
  const safeTitle = escapeHtml(readableTitle);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex, follow" />
    <meta http-equiv="refresh" content="0;url=${safeUrl}" />
    <link rel="canonical" href="${safeUrl}" />
    <script>window.location.replace(${JSON.stringify(targetCanonicalUrl)});</script>
    <title>${safeTitle} • GlobalStreamHub 4K VIP</title>
  </head>
  <body style="background:#060814;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;padding:2rem;">
    <main style="max-width:720px;margin:0 auto;">
      <h1>${safeTitle}</h1>
      <p>Redirecting to the updated guide: <a href="${safeUrl}" style="color:#38bdf8;">${safeUrl}</a>.</p>
    </main>
  </body>
</html>
`;
}

async function generateStaticRoutes() {
  console.log('🚀 Generating Rich Pre-Rendered Static Route HTML for GitHub Pages, Apache & SEO...');
  const distDir = path.resolve('dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('❌ dist/index.html not found. Please run vite build first.');
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const datasets = await loadAppDatasets();

  const blogPosts = datasets.BLOG_POSTS || [];
  const blogBySlug = Object.fromEntries(blogPosts.map(p => [p.slug, p]));

  const setupGuides = datasets.ALL_SETUP_GUIDES || [];
  const setupBySlug = Object.fromEntries(setupGuides.map(g => [g.slug, g]));

  const regionalConfig = datasets.REGIONAL_CONFIG || {};
  const channelCategories = datasets.CHANNEL_CATEGORIES || [];
  const mockChannels = datasets.MOCK_CHANNELS || [];
  const subscriptionPlans = datasets.SUBSCRIPTION_PLANS || [];
  const faqs = datasets.FAQS || [];
  const deviceCategories = datasets.DEVICE_CATEGORIES || [];
  const shortcodesVault = datasets.DOWNLOADER_SHORTCODES_VAULT || [];
  const ukIspOptimizations = datasets.UK_ISP_OPTIMIZATIONS || [];
  const desktopDownloads = datasets.CBR_TV_DESKTOP_DOWNLOADS || [];
  const fixtures = typeof datasets.generateDynamicLiveFixtures === 'function'
    ? datasets.generateDynamicLiveFixtures()
    : [];

  console.log(`📚 Loaded ${blogPosts.length} blog posts, ${setupGuides.length} setup guides, ${Object.keys(regionalConfig).length} regional markets, ${mockChannels.length} channels, and ${fixtures.length} sports fixtures.`);

  let generatedCount = 0;
  let redirectCount = 0;

  for (const route of CANONICAL_ROUTES) {
    const cleanRoute = route.replace(/^\/+/, '');
    const targetDir = path.join(distDir, cleanRoute);
    const targetFile = path.join(targetDir, 'index.html');
    fs.mkdirSync(targetDir, { recursive: true });

    const normalizedRoute = route === '/' ? '/' : `${route.replace(/\/+$/, '')}/`;
    const canonicalUrl = `${DOMAIN}${normalizedRoute}`;
    const pathParts = cleanRoute.split('/').filter(Boolean);
    const slug = pathParts[pathParts.length - 1] || '';

    const BENCHMARK_BLOG_SLUGS = {
      '/blog/ukbestiptv': 'blog-ukbestiptv-benchmark',
      '/blog/usabestiptv': 'blog-usabestiptv-benchmark',
      '/blog/europemoststableiptv': 'blog-europemoststableiptv-benchmark',
      '/blog/arabicbestiptv': 'blog-arabicbestiptv-benchmark'
    };

    const resolvedBlogSlug = BENCHMARK_BLOG_SLUGS[route] || ((pathParts[0] === 'blog' && pathParts.length > 1) || ['/ukbestiptv', '/usabestiptv', '/europemoststableiptv', '/arabicbestiptv'].includes(route) ? slug : null);
    const blogEntry = resolvedBlogSlug ? blogBySlug[resolvedBlogSlug] : null;
    const setupEntry = pathParts[0] === 'setup' && pathParts.length > 1 ? setupBySlug[slug] : null;
    const setupHubKey = pathParts[0] === 'setup' && pathParts.length > 1 && SETUP_HUB_META[slug] ? slug : null;
    const marketKey = ROUTE_TO_MARKET[route];
    const regionalEntry = marketKey ? regionalConfig[marketKey] : null;
    const explicitMeta = ROUTE_METADATA[route];

    let meta;
    let bodyHtml = '';
    let extraSchemaNodes = [];
    let extraFooterLinks = [];

    if (blogEntry) {
      meta = {
        title: explicitMeta?.title || `${blogEntry.title} • GlobalStreamHub`,
        h1: explicitMeta?.h1 || blogEntry.title,
        description: explicitMeta?.description || blogEntry.excerpt,
        keywords: explicitMeta?.keywords || `${(blogEntry.tags || []).join(', ')}, globalstreamhub`
      };
      bodyHtml = renderBlogArticleSections(blogEntry);
      if (Array.isArray(blogEntry.content?.faq) && blogEntry.content.faq.length > 0) {
        extraSchemaNodes.push({
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          "mainEntity": blogEntry.content.faq.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        });
      }
      extraFooterLinks = [
        { href: '/blog/ukbestiptv/', label: 'UK Benchmark' },
        { href: '/blog/usabestiptv/', label: 'USA Cost Audit' },
      ];
    } else if (regionalEntry) {
      meta = {
        title: explicitMeta?.title || regionalEntry.metaTitle,
        h1: `${regionalEntry.h1Title} — ${regionalEntry.h1Highlight}`,
        description: explicitMeta?.description || regionalEntry.metaDescription,
        keywords: explicitMeta?.keywords || `${regionalEntry.countryName} iptv, 4k iptv subscription`
      };
      bodyHtml = renderRegionalSections(regionalEntry);
      if (Array.isArray(regionalEntry.faqs) && regionalEntry.faqs.length > 0) {
        extraSchemaNodes.push({
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          "mainEntity": regionalEntry.faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        });
      }
      extraFooterLinks = [
        { href: '/uk-iptv/', label: 'UK IPTV' },
        { href: '/usa-iptv/', label: 'USA IPTV' },
        { href: '/canada-iptv/', label: 'Canada IPTV' },
        { href: '/europe-iptv/', label: 'Europe IPTV' },
      ];
    } else if (setupEntry) {
      meta = {
        title: `${setupEntry.title} (2026 Tutorial) • GlobalStreamHub`,
        h1: setupEntry.title,
        description: `${setupEntry.summary} Step-by-step setup guide for ${setupEntry.deviceCategoryLabel} using ${setupEntry.playerName}.`,
        keywords: `${(setupEntry.targetKeywords || []).join(', ')}, downloader code 2130837`
      };
      bodyHtml = renderSetupGuideSections(setupEntry, desktopDownloads);
      if (Array.isArray(setupEntry.steps) && setupEntry.steps.length > 0) {
        extraSchemaNodes.push({
          "@type": "HowTo",
          "@id": `${canonicalUrl}#howto`,
          "name": setupEntry.title,
          "description": setupEntry.summary,
          "step": setupEntry.steps.map((s, idx) => ({
            "@type": "HowToStep",
            "position": idx + 1,
            "name": s.title,
            "text": s.description,
            "url": `${canonicalUrl}#step-${s.stepNumber || idx + 1}`
          }))
        });
      }
      if (Array.isArray(setupEntry.faqs) && setupEntry.faqs.length > 0) {
        extraSchemaNodes.push({
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          "mainEntity": setupEntry.faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        });
      }
      extraFooterLinks = [
        { href: '/setup/cbr-tv/', label: 'CBR TV App' },
        { href: '/setup/firestick-tivimate/', label: 'FireStick TiviMate' },
        { href: '/setup/firestick-smarters-pro/', label: 'FireStick Smarters Pro' },
      ];
    } else if (setupHubKey || route === '/setup') {
      const hubMeta = setupHubKey ? SETUP_HUB_META[setupHubKey] : explicitMeta;
      meta = {
        title: hubMeta.title,
        h1: hubMeta.h1,
        description: hubMeta.description,
        keywords: hubMeta.keywords
      };
      bodyHtml = renderSetupHubSections({
        hubKey: setupHubKey,
        allGuides: setupGuides,
        categories: deviceCategories,
        shortcodes: shortcodesVault,
        ispTips: ukIspOptimizations
      });
      if (Array.isArray(hubMeta.faqs) && hubMeta.faqs.length > 0) {
        extraSchemaNodes.push({
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          "mainEntity": hubMeta.faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        });
      }
      extraFooterLinks = [
        { href: '/setup/cbr-tv/', label: 'CBR TV App' },
        { href: '/setup/firestick/', label: 'FireStick Hub' },
        { href: '/setup/tivimate/', label: 'TiviMate Hub' },
        { href: '/setup/smarters/', label: 'Smarters Hub' },
        { href: '/setup/smart-tv/', label: 'Smart TV Hub' },
      ];
    } else if (route === '/channels') {
      meta = explicitMeta;
      bodyHtml = `
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.65rem;">Live Channel Packages by Region &amp; Category</h2>
          <ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">
            ${channelCategories.map(c => `<li style="margin-bottom:0.35rem;"><strong>${escapeHtml(c.name)}</strong> — ${c.count}+ channels${c.badge ? ` (${escapeHtml(c.badge)})` : ''}</li>`).join('')}
          </ul>
        </section>
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#ffffff;margin-bottom:0.65rem;">Featured 4K UHD &amp; 60FPS Live Broadcast Feeds</h2>
          <div style="display:grid;gap:0.75rem;">
            ${mockChannels.slice(0, 24).map(ch => `<article style="padding:0.75rem 1rem;border-radius:10px;background:rgba(15,23,42,0.55);border:1px solid rgba(255,255,255,0.08);"><h3 style="font-size:1.02rem;font-weight:700;color:#ffffff;margin:0 0 0.25rem 0;">${escapeHtml(ch.name)} (${escapeHtml(ch.resolution)} • ${ch.fps}FPS)</h3><p style="color:#cbd5e1;font-size:14px;margin:0;">Region: ${escapeHtml(ch.country)} • Now Streaming: ${escapeHtml(ch.currentProgram || '24/7 Live HD/4K Feed')}</p></article>`).join('')}
          </div>
        </section>
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.25rem;font-weight:700;color:#38bdf8;margin-bottom:0.5rem;">Regional Channel Directories</h2>
          <p style="color:#cbd5e1;line-height:1.65;">Explore full regional lineups for <a href="/uk-iptv/" style="color:#38bdf8;">United Kingdom</a>, <a href="/usa-iptv/" style="color:#38bdf8;">United States</a>, <a href="/canada-iptv/" style="color:#38bdf8;">Canada</a>, <a href="/ireland-iptv/" style="color:#38bdf8;">Ireland</a>, and <a href="/europe-iptv/" style="color:#38bdf8;">Europe</a>.</p>
        </section>`;
    } else if (route === '/sports') {
      meta = explicitMeta;
      bodyHtml = `
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.65rem;">Upcoming 4K UHD Matchday Schedule (Premier League, UCL, Serie A, Bundesliga, NFL &amp; NBA)</h2>
          <div style="display:grid;gap:0.85rem;">
            ${fixtures.map(f => `<article style="padding:0.9rem 1rem;border-radius:10px;background:rgba(15,23,42,0.6);border:1px solid rgba(255,255,255,0.08);"><h3 style="font-size:1.08rem;font-weight:700;color:#ffffff;margin:0 0 0.3rem 0;">${escapeHtml(f.homeTeam)} vs ${escapeHtml(f.awayTeam)} — ${escapeHtml(f.league)}</h3><p style="color:#cbd5e1;font-size:14px;margin:0 0 0.25rem 0;">Kickoff: ${escapeHtml(f.dayLabel)} • Stadium: ${escapeHtml(f.stadium || f.venue || 'Broadcast Venue')}</p><p style="color:#94a3b8;font-size:13px;margin:0 0 0.25rem 0;">4K Channels: ${escapeHtml((f.channels || []).join(' • '))}</p>${f.lineupInfo ? `<p style="color:#94a3b8;font-size:13px;margin:0;">${escapeHtml(f.lineupInfo)}</p>` : ''}</article>`).join('')}
          </div>
        </section>
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.25rem;font-weight:700;color:#ffffff;margin-bottom:0.5rem;">Zero Blackout 60FPS Coverage</h2>
          <p style="color:#cbd5e1;line-height:1.65;">Stream all 380 Saturday 3:00 PM Premier League games, UEFA Champions League HDR broadcasts, Sky Sports+, TNT Sports Ultimate, NFL Sunday Ticket, RedZone, TSN 1-5, and Formula 1 UHD with Anti-Freeze v9.8 routing and zero regional blackouts.</p>
        </section>`;

      extraSchemaNodes.push(...fixtures.slice(0, 6).map((f, idx) => {
        const start = new Date(Date.now() + idx * 3600000);
        const end = new Date(start.getTime() + 7200000);
        const venueName = f.stadium || f.venue || `${f.homeTeam} Stadium`;
        const isUS = f.leagueKey === 'nfl' || f.leagueKey === 'nba';
        return {
          "@type": "SportsEvent",
          "name": `${f.homeTeam} vs ${f.awayTeam}`,
          "description": `Watch ${f.homeTeam} vs ${f.awayTeam} (${f.league}) live in native 4K 60FPS UHD on ${(f.channels || []).join(', ')}.`,
          "image": DEFAULT_IMAGE,
          "sport": f.league,
          "startDate": start.toISOString(),
          "endDate": end.toISOString(),
          "eventStatus": "https://schema.org/EventScheduled",
          "eventAttendanceMode": "https://schema.org/MixedEventAttendanceMode",
          "location": {
            "@type": "Place",
            "name": venueName,
            "address": {
              "@type": "PostalAddress",
              "streetAddress": venueName,
              "addressLocality": venueName.includes(',') ? venueName.split(',').pop().trim() : (isUS ? 'New York' : 'London'),
              "addressCountry": isUS ? 'US' : 'GB'
            }
          },
          "organizer": { "@type": "Organization", "name": "GlobalStreamHub 4K VIP", "url": `${DOMAIN}/` },
          "offers": {
            "@type": "Offer",
            "url": `${DOMAIN}/free-trial/`,
            "price": "0.00",
            "priceCurrency": "GBP",
            "availability": "https://schema.org/InStock",
            "validFrom": "2026-11-01T00:00:00Z"
          }
        };
      }));
    } else if (route === '/pricing') {
      meta = explicitMeta;
      bodyHtml = `
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.75rem;">Transparent 4K VIP Subscription Plans</h2>
          <div style="display:grid;gap:0.9rem;">
            ${subscriptionPlans.map(p => `<article style="padding:1rem;border-radius:10px;background:rgba(15,23,42,0.6);border:1px solid rgba(255,255,255,0.08);"><h3 style="font-size:1.08rem;font-weight:700;color:#ffffff;margin:0 0 0.3rem 0;">${escapeHtml(p.name)} — £${p.priceGBP.toFixed(2)} / $${p.priceUSD.toFixed(2)}</h3><p style="color:#94a3b8;font-size:13px;margin:0 0 0.45rem 0;">${escapeHtml(p.durationLabel)}${p.badge ? ` • ${escapeHtml(p.badge)}` : ''}</p><ul style="padding-left:1.25rem;color:#cbd5e1;font-size:14px;line-height:1.55;margin:0;">${(p.features || []).map(ft => `<li>${escapeHtml(ft)}</li>`).join('')}</ul></article>`).join('')}
          </div>
        </section>`;
    } else if (route === '/free-trial') {
      meta = explicitMeta;
      const trialFaqs = [
        { q: 'Do I need to enter a credit card or PayPal details for the 24-hour free trial?', a: 'No credit card, debit card, or billing mandate is ever required. Your 24-hour VIP test pass costs £0.00 ($0.00) and expires automatically with zero surprise charges.' },
        { q: 'How quickly do my Xtream Codes, M3U URL, and CBR TV App login arrive?', a: 'Trial provisioning is fully automated and delivers working credentials directly on screen and via WhatsApp or Email in roughly 10 seconds.' },
        { q: 'Which devices and IPTV players work during the 24-hour test?', a: 'You can test on Amazon FireStick 4K Max (Downloader code 2130837 for CBR TV or 289018 for TiviMate), Samsung & LG Smart TVs, Apple TV 4K, Nvidia Shield, iPhone/iPad, Android phones, and Windows or Mac computers.' }
      ];
      bodyHtml = `
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.65rem;">What Is Included in Your 24-Hour Free VIP Trial (£0.00)</h2>
          <ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">
            <li>Unrestricted access to all 18,500+ live channels across UK, USA, Canada, Ireland, and Europe.</li>
            <li>Every Sky Sports 4K UHD, TNT Sports Ultimate, NBC Peacock, NFL RedZone, and TSN 1-5 feed with zero 3pm blackouts.</li>
            <li>Over 65,000+ 4K HDR movies and complete TV boxsets with multi-language subtitles and 7-day Catch-Up TV.</li>
            <li>Instant automated Xtream Codes API, M3U URL, and official CBR TV app login (Downloader code: 2130837).</li>
            <li>Zero credit card required, zero auto-billing, and full Anti-Freeze v9.8 Equinix routing without needing an external VPN.</li>
          </ul>
        </section>
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.25rem;font-weight:700;color:#ffffff;margin-bottom:0.6rem;">How to Start Your Free Trial in 3 Steps</h2>
          <ol style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">
            <li>Select your streaming device (<a href="/setup/firestick/" style="color:#38bdf8;">Amazon FireStick 4K</a>, <a href="/setup/smart-tv/" style="color:#38bdf8;">Samsung / LG Smart TV</a>, <a href="/setup/apple-tv/" style="color:#38bdf8;">Apple TV 4K</a>, <a href="/setup/android/" style="color:#38bdf8;">Android TV</a>, or <a href="/setup/pc-web/" style="color:#38bdf8;">Windows/Mac</a>).</li>
            <li>Install the official <a href="/setup/cbr-tv/" style="color:#38bdf8;">CBR TV App (Downloader code 2130837)</a> or <a href="/setup/tivimate/" style="color:#38bdf8;">TiviMate Pro (Downloader code 289018)</a>.</li>
            <li>Receive instant automated credentials on-screen and activate 24 hours of uncompressed 4K 60FPS streaming, plus verify your broadband via our <a href="/speed-test/" style="color:#38bdf8;">Equinix CDN Speed Test</a>.</li>
          </ol>
        </section>
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.75rem;">Free Trial Frequently Asked Questions</h2>
          ${trialFaqs.map(f => `<div style="margin-bottom:0.85rem;"><h3 style="font-size:1.05rem;font-weight:700;color:#e2e8f0;margin:0 0 0.25rem 0;">${escapeHtml(f.q)}</h3><p style="color:#cbd5e1;line-height:1.65;margin:0;">${escapeHtml(f.a)}</p></div>`).join('')}
        </section>`;
      extraSchemaNodes.push({
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": trialFaqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      });
    } else if (route === '/speed-test') {
      meta = explicitMeta;
      const speedFaqs = [
        { q: 'Why does Netflix work fine while live 4K sports IPTV buffers at 8pm?', a: 'VoD services like Netflix buffer up to 60 seconds ahead and are rarely throttled by UK/US ISPs, whereas live 60FPS football matches require steady real-time throughput with low jitter. Disabling ISP Web Safe / Shield filters and connecting on 5GHz Wi-Fi or Ethernet fixes 95% of evening buffering.' },
        { q: 'What broadband speed and ping do I need for 4K 60FPS UHD channels?', a: 'A reliable 35 Mbps download speed with under 35ms ping and under 2ms packet jitter is ideal for native 4K HEVC 60FPS sports, while 20 Mbps handles all 1080p 60fps feeds smoothly.' },
        { q: 'How do Virgin Media, BT, and Sky customers stop weekend matchday throttling?', a: 'Log into your ISP portal and disable Web Safe (Virgin Media), Smart Setup & Web Protect (BT), or Broadband Shield (Sky), then use our official CBR TV App (Downloader code 2130837) which includes built-in Anti-ISP routing.' }
      ];
      bodyHtml = `
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.6rem;">Global 10Gbps Equinix CDN Streaming Clusters</h2>
          <ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">
            <li><strong>London Docklands (Equinix LD4 &amp; LD8):</strong> Direct UK LINX peering (&lt;5ms ping for BT, Virgin Media, Sky, Hyperoptic).</li>
            <li><strong>Frankfurt (DE-CIX Edge):</strong> Central European fiber hub (&lt;8ms latency across Germany, France, Switzerland, Austria).</li>
            <li><strong>Amsterdam (AMS-IX Cluster):</strong> Benelux &amp; Nordic 4K relay (&lt;7ms latency).</li>
            <li><strong>New York / Secaucus (Equinix NY4) &amp; Toronto:</strong> Transatlantic North American 100Gbps uplinks for NFL, NBA, NHL, and MLS.</li>
          </ul>
        </section>
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.25rem;font-weight:700;color:#ffffff;margin-bottom:0.6rem;">Minimum Broadband Speeds &amp; Jitter Benchmarks for 4K 60FPS</h2>
          <p style="color:#cbd5e1;line-height:1.65;">720p HD: 10 Mbps • 1080p Full HD 60FPS: 20 Mbps • Native 4K UHD HDR10: 35+ Mbps with under 35ms latency and &lt; 2ms jitter. Always test directly from the streaming room or via Ethernet/5GHz Wi-Fi rather than a congested 2.4GHz band.</p>
        </section>
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.25rem;font-weight:700;color:#38bdf8;margin-bottom:0.6rem;">Broadband Router Optimization &amp; Anti-Throttling Settings</h2>
          <ul style="padding-left:1.35rem;color:#cbd5e1;line-height:1.65;">
            ${ukIspOptimizations.map(isp => `<li style="margin-bottom:0.45rem;"><strong>${escapeHtml(isp.ispName)} (${escapeHtml(isp.blockingFeature)}):</strong> ${escapeHtml(isp.howToDisable)} Recommended DNS: ${escapeHtml(isp.recommendedDns)}</li>`).join('')}
          </ul>
        </section>
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#ffffff;margin-bottom:0.75rem;">Speed &amp; Buffering Troubleshooting FAQs</h2>
          ${speedFaqs.map(f => `<div style="margin-bottom:0.85rem;"><h3 style="font-size:1.05rem;font-weight:700;color:#e2e8f0;margin:0 0 0.25rem 0;">${escapeHtml(f.q)}</h3><p style="color:#cbd5e1;line-height:1.65;margin:0;">${escapeHtml(f.a)}</p></div>`).join('')}
        </section>`;
      extraSchemaNodes.push({
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": speedFaqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      });
    } else if (route === '/faq') {
      meta = explicitMeta;
      bodyHtml = `
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.75rem;">Complete Knowledge Base &amp; Support Answers (${faqs.length})</h2>
          ${faqs.map(f => `<article style="margin-bottom:1.1rem;"><h3 style="font-size:1.08rem;font-weight:700;color:#ffffff;margin:0 0 0.3rem 0;">${escapeHtml(f.q)}</h3><p style="color:#cbd5e1;line-height:1.65;margin:0;">${escapeHtml(f.a)}</p></article>`).join('')}
        </section>`;
      if (faqs.length > 0) {
        extraSchemaNodes.push({
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        });
      }
    } else if (route === '/blog') {
      meta = explicitMeta;
      bodyHtml = `
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.3rem;font-weight:700;color:#38bdf8;margin-bottom:0.75rem;">All Streaming Guides, Benchmark Audits &amp; Match Previews (${blogPosts.length})</h2>
          <div style="display:grid;gap:0.9rem;">
            ${blogPosts.map(p => {
              const postUrl = getBlogCanonicalUrl(p.slug);
              return `<article style="padding:0.9rem 1rem;border-radius:10px;background:rgba(15,23,42,0.6);border:1px solid rgba(255,255,255,0.08);"><h3 style="font-size:1.06rem;font-weight:700;margin:0 0 0.35rem 0;"><a href="${escapeHtml(postUrl)}" style="color:#38bdf8;text-decoration:none;">${escapeHtml(p.title)}</a></h3><p style="color:#cbd5e1;font-size:14px;line-height:1.6;margin:0 0 0.35rem 0;">${escapeHtml(p.excerpt)}</p><p style="color:#94a3b8;font-size:12px;margin:0;">${escapeHtml(p.categoryLabel)} • ${escapeHtml(p.date)} • ${escapeHtml(p.readTime)}</p></article>`;
            }).join('')}
          </div>
        </section>`;
    } else {
      const readable = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      meta = {
        title: `${readable} • GlobalStreamHub VIP 4K`,
        h1: readable,
        description: `Official streaming guide and access for ${readable}. Stream in 4K UHD 60FPS with 24h instant free trial.`,
        keywords: 'best iptv uk, 4k iptv subscription, cbr tv 2130837, globalstreamhub'
      };
    }

    const cleanH1 = meta.h1 || meta.title.split('•')[0].trim();
    const safeTitle = escapeHtml(meta.title);
    const safeDesc = escapeHtml(meta.description);
    const safeKeywords = escapeHtml(meta.keywords);
    const safeCanonical = escapeHtml(canonicalUrl);

    let customHtml = templateHtml
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(/<meta name="title" content="[^"]*"\s*\/>/i, `<meta name="title" content="${safeTitle}" />`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/i, `<meta name="description" content="${safeDesc}" />`)
      .replace(/<meta name="keywords" content="[^"]*"\s*\/>/i, `<meta name="keywords" content="${safeKeywords}" />`)
      .replace(/<link rel="canonical" href="[^"]*"\s*\/>/i, `<link rel="canonical" href="${safeCanonical}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/>/i, `<meta property="og:title" content="${safeTitle}" />`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/>/i, `<meta property="og:description" content="${safeDesc}" />`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/>/i, `<meta property="og:url" content="${safeCanonical}" />`)
      .replace(/<meta property="twitter:title" content="[^"]*"\s*\/>/i, `<meta property="twitter:title" content="${safeTitle}" />`)
      .replace(/<meta property="twitter:description" content="[^"]*"\s*\/>/i, `<meta property="twitter:description" content="${safeDesc}" />`)
      .replace(/<meta property="twitter:url" content="[^"]*"\s*\/>/i, `<meta property="twitter:url" content="${safeCanonical}" />`);

    if (!REGIONAL_HREFLANG_ROUTES.has(route)) {
      customHtml = customHtml.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/>/gi, '');
    }

    if (!customHtml.includes('<base href="/"')) {
      customHtml = customHtml.replace('<head>', '<head>\n    <base href="/" />');
    }

    customHtml = customHtml
      .replace(/(href|src)="\.\/assets\//g, '$1="/assets/')
      .replace(/(href|src)="assets\//g, '$1="/assets/');

    // Strip homepage JSON-LD so subpages carry clean self-specific schema graphs
    customHtml = customHtml.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');

    const breadcrumbItems = [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` }
    ];

    if (pathParts[0] === 'setup') {
      breadcrumbItems.push({ "@type": "ListItem", "position": 2, "name": "Setup Guides", "item": `${DOMAIN}/setup/` });
      if (pathParts.length > 1) {
        breadcrumbItems.push({ "@type": "ListItem", "position": 3, "name": cleanH1, "item": canonicalUrl });
      }
    } else if (pathParts[0] === 'blog') {
      breadcrumbItems.push({ "@type": "ListItem", "position": 2, "name": "Knowledge Base & Guides", "item": `${DOMAIN}/blog/` });
      if (pathParts.length > 1) {
        breadcrumbItems.push({ "@type": "ListItem", "position": 3, "name": cleanH1, "item": canonicalUrl });
      }
    } else {
      breadcrumbItems.push({ "@type": "ListItem", "position": 2, "name": cleanH1, "item": canonicalUrl });
    }

    const isArticle = (pathParts[0] === 'blog' && pathParts.length > 1) || ['/ukbestiptv', '/usabestiptv', '/europemoststableiptv', '/arabicbestiptv'].includes(route);
    const graphNodes = [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        "url": canonicalUrl,
        "name": meta.title,
        "description": meta.description,
        "isPartOf": { "@id": `${DOMAIN}/#website` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        "itemListElement": breadcrumbItems
      },
      ...extraSchemaNodes
    ];

    if (isArticle && blogEntry) {
      graphNodes.push({
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        "headline": cleanH1,
        "description": meta.description,
        "image": DEFAULT_IMAGE,
        "datePublished": blogEntry.isoDate || '2026-11-19',
        "dateModified": blogEntry.isoDate || '2026-11-19',
        "mainEntityOfPage": canonicalUrl,
        "author": { "@type": "Person", "name": blogEntry.author?.name || "GlobalStreamHub Editorial Team" },
        "publisher": { "@type": "Organization", "name": "GlobalStreamHub VIP", "url": `${DOMAIN}/` }
      });
    }

    const pageSchemaScript = `\n    <script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": graphNodes }, null, 2)}\n    </script>`;
    customHtml = customHtml.replace('</head>', `${pageSchemaScript}\n  </head>`);

    const staticBodyHtml = buildStaticSemanticHtml({
      h1: cleanH1,
      description: meta.description,
      canonicalUrl,
      breadcrumbs: breadcrumbItems,
      bodyHtml,
      extraFooterLinks
    });

    customHtml = customHtml.replace(
      /<noscript>[\s\S]*?<\/noscript>/i,
      ''
    );

    customHtml = customHtml.replace(
      /<div id="root"[^>]*>[\s\S]*?(?=<\/body>)/i,
      `<div id="root" class="w-full max-w-full overflow-x-hidden min-h-screen bg-[#060814] text-slate-100">\n      ${staticBodyHtml}\n    </div>\n  `
    );

    fs.writeFileSync(targetFile, customHtml, 'utf-8');
    generatedCount++;
  }

  for (const [aliasRoute, targetCanonicalPath] of Object.entries(LEGACY_ALIAS_REDIRECTS)) {
    const cleanAlias = aliasRoute.replace(/^\/+/, '');
    const targetCanonicalUrl = `${DOMAIN}${targetCanonicalPath}`;
    const readableTitle = cleanAlias.split('/').pop().replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const aliasHtml = buildAliasCanonicalHtml(targetCanonicalUrl, readableTitle);

    const aliasDir = path.join(distDir, cleanAlias);
    fs.mkdirSync(aliasDir, { recursive: true });
    fs.writeFileSync(path.join(aliasDir, 'index.html'), aliasHtml, 'utf-8');

    redirectCount++;
  }

  console.log(`✅ Generated ${generatedCount} rich canonical static HTML pages (matching sitemap.xml 1:1)!`);
  console.log(`🔗 Generated ${redirectCount} clean redirect HTML pages for legacy aliases (no duplicate .html files)!`);
}

generateStaticRoutes().catch((err) => {
  console.error('❌ Static route generation error:', err);
  process.exit(1);
});
