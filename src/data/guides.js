import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps are app-neutral: the
 * IPTVFlag team tells each customer which login type applies
 * (Xtream Codes, M3U link or MAG portal) and which player runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your login',
  body: 'Use the [login type](/support/getting-started/#login-details) we sent: Xtream Codes (server address, username, password) or an M3U link. Go slowly. Logins are case-sensitive, and an extra space after the password is the top cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first load, then add favourites',
  body: 'The first sign-in pulls in the channel list and the guide, which may take a minute or two. Open a group, play a channel and mark the ones you watch every day as favourites so they stay on top.',
};

const sharedRequirements = [
  'An active IPTVFlag plan or free trial, with the login we sent on WhatsApp',
  'A steady internet connection (on a TV, a cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Type the details by hand rather than pasting. Check capital letters, a zero against the letter O, and that the server address begins with “http://” and ends with its port. Still refused? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stall or buffer',
    a: 'Restart the device and the router, use a cable if you can and pause big downloads. Make sure you are inside the screen limit of [your plan](/pricing/). Our [buffering guide](/blog/stop-iptv-buffering/) lists every check.',
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data can arrive a few minutes after the first login. If it stays blank, look for “Refresh EPG” or “Update guide” in the app settings, or read the [blank guide fix](/support/troubleshooting/#blank-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns nearly any HDMI television into an IPTVFlag screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-details) once, and the channel list is there each time you switch on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Go to Find, then Search', body: 'On the Fire TV home screen, highlight Find and pick Search. You can also hold the microphone button and say the name of the player our team suggested.' },
      { title: 'Download the player', body: 'Open its page, press Get or Download and wait until the button says Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself', a: 'Go to Settings, Applications, Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart from Settings, My Fire TV, Restart. A stick that is nearly full is the usual culprit, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, as well as Chromecast with Google TV and NVIDIA Shield, install players directly from Google Play. Once you sign in it behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and pick Search for apps. On older Android TV models, start the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (see [getting started](/support/getting-started/)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its logo', a: 'Go to Settings, Apps, choose the player and clear its cache and storage. Restart from Settings, System, Restart, then sign in once more.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs use Tizen and a store with a few IPTV players. Some accept your IPTVFlag login on the TV itself; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, choose Apps and use the magnifier to look for the player our team named.' },
      { title: 'Install and open it', body: 'Select Install, then Open. If the app displays a device ID or a MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, go to the player’s website on a phone or PC, enter the code and add your M3U link or Xtream details there. Other apps accept the login on the TV. You can also send the code to the [team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'App lists change with the country and the model year. Ask for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and the LG Content Store. Add a player there and IPTVFlag streams on the TV itself, with no extra box. The steps resemble those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store (labelled simply Apps on some models).' },
      { title: 'Get the player', body: 'Search for the player we suggested, choose Install and launch it from the home bar when it is done.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or a device key, register it on the player’s website along with your playlist. If not, type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture menu and use a network cable if you can. The [buffering guide](/blog/stop-iptv-buffering/) explains why a wired link is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, IPTVFlag plays inside an App Store player controlled with the Siri Remote, one of the neatest living-room setups. Other devices are covered in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS'],
    steps: [
      { title: 'Go to the App Store', body: 'From the home screen, open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Find the player we named, choose Get and open it once it has downloaded.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and pick Restart, or go to Settings, System, Restart. If that fails, delete the app, install it again and [let us know](/contact/) if it repeats.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no apps. They load IPTVFlag from a portal that recognises the box by its MAC address. We attach the box to your plan and send a [portal address](/support/getting-started/#login-details) for you to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the label under the box (it usually begins 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the label [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Find the portal settings', body: 'On the box, open Settings, System settings, Servers, Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “IPTVFlag”, type the portal URL exactly as we sent it and press OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The channel list loads as it starts up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the label one character at a time, check the portal URL for typing mistakes and restart. The [login help](/support/getting-started/#login-details) explains portals.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, IPTVFlag travels with your iPhone or iPad: the kitchen, the garden, a hotel abroad. At home it works nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Go to Settings, Mobile Data (Cellular) and let the player use data. Live TV uses a lot, so read the [buffering guide](/blog/stop-iptv-buffering/) for ways to keep it down.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so IPTVFlag can go with you wherever there is a [steady connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is nearly the same.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or get VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media, Open Network Stream, paste your [M3U link](/support/getting-started/#login-details) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the full playlist. A dedicated IPTV player adds groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View, Playlist (Ctrl + L) to list all channels and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch IPTVFlag in a native Mac App Store player or open the playlist in VLC, as you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or get VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your login. In VLC, choose File, Open Network, paste your [M3U link](/support/getting-started/#login-details) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `Install IPTV on ${d.name}: step-by-step`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best on ${d.short}?`,
          a: 'Player apps come and go, so the [IPTVFlag team](/contact/) tells you which one is running well on your exact model right now. Just ask on WhatsApp.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. You can install the player on every device you own. The number that can play at the same time is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
