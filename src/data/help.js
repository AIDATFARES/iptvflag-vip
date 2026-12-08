/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'IPTVFlag Getting Started: Plan, Login, First Channel',
    metaDescription: 'IPTVFlag getting started help: pick a plan, receive an Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K, with 24/7 WhatsApp help.',
    intro: 'Your first day with the service, from picking a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose the number of screens and the length on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice typed out, so all that is left is pressing send.',
          'Someone from the team answers, agrees the price and the way to pay, then switches your line on. Money is never collected on this website.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The login you will be given',
        body: [
          'There are three kinds: **Xtream Codes** (a server address, a username and a password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes fits most current players because it brings in the groups, the guide and the VOD library together. An M3U link opens in nearly any player, VLC included. A MAG portal is only for MAG boxes and is tied to the MAC address of the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Which player app to install',
        body: [
          'IPTVFlag runs inside player apps made by other companies. The right one depends on your device, so the team names a player that works well on your model today.',
          'Install it and follow the [guide for your device](/installation/). The player can sit on several devices; your plan decides how many may stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as they were sent. Logins are case-sensitive, and a space at the end causes an error. The first sync pulls in the channel list and the guide and can take a minute or two.',
          'Once it is done, mark the channels you watch most as favourites so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you would like to test. It opens WhatsApp with the answers ready to send.',
          'The team replies with trial access in the chat. You pay nothing and choose a plan only if you like what you see. The [plan guide](/blog/pick-the-right-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'IPTVFlag Troubleshooting: Buffering, Login, EPG Fixes',
    metaDescription: 'IPTVFlag troubleshooting: fast fixes for buffering, a rejected login, an empty TV guide, a dead channel or a crashing app, plus 24/7 WhatsApp help.',
    intro: 'Fixes for the problems we see most often. If none of them work, the team is on WhatsApp all day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a network cable in place of Wi-Fi. Pause downloads, console updates and other streams in the house.',
          'Also check that you are inside your plan’s screen count, because a phone or a second TV left playing counts too. The [buffering guide](/blog/stop-iptv-buffering/) goes through every step.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses my login',
        body: [
          'Type the details again by hand. Look out for capital letters, a zero typed as the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it through the [contact page](/contact/) and we will check your line and send the details again.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often shows up a few minutes after the first sign-in. Find “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players load the guide only with an Xtream Codes login. If you use an M3U link, ask the team whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Open two or three other channels. If they play, the problem is only that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and go through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps shutting down',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick, a full memory is the usual reason.',
          'If it still closes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'IPTVFlag Billing, Renewal and Refund Help',
    metaDescription: 'IPTVFlag billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, with no automatic renewal.',
    intro: 'Renewals, extra screens, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'A plan never renews on its own, since this site holds no card details. Write to the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen? Send your current plan details through the [contact page](/contact/) and we explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you may request a refund. The conditions are written in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login to yourself',
        body: [
          'A login is meant for your own household. Do not post it online or pass it on outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
