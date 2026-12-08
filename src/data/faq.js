export const faqCategories = [
  {
    id: 'basics',
    title: 'About IPTVFlag',
    items: [
      { q: 'What is IPTVFlag?', a: 'IPTVFlag is an internet TV subscription. Live channels and a large VOD library reach you over your broadband, with no dish and no cable box. You put a player app on your TV, stick, phone or computer, type one login, and the list fills up. Each popular device has a written [setup guide](/installation/).' },
      { q: 'Is it IPTVFlag, IPTV Flag or Iptvflag?', a: 'They are all the same service. The brand is written IPTVFlag, and people also type IPTV Flag, Iptvflag, IPTV Flag TV or IPTVFlag IPTV. Searching any of those leads to this website.' },
      { q: 'What does a subscription include?', a: 'Every plan opens 50,000+ live channels and 200,000+ VOD movies and series, sorted by country and category, in 4K and Full HD, with an EPG guide. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Do I need a satellite dish or a cable box?', a: 'No. The service travels only over your internet line. All you need is a [compatible device](/devices/), a player app and the login we send you.' },
      { q: 'Can I test it for free?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV before you pay.' },
      { q: 'Where is it meant to be watched?', a: 'In homes across the USA, Canada and Europe, with channels from around the world in the line-up. Planning to watch from another country? [Ask the team](/contact/) first and you will get a plain answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long does a plan last?', a: 'Plans run for 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total together with its cost per month.' },
      { q: 'What counts as a screen?', a: 'One screen is one device playing at a given moment. You may install the app on many devices; your plan sets how many can stream together.' },
      { q: 'Is a 2-screen plan cheaper than two single plans?', a: 'Yes. For the same length it costs 10% less, which makes sharing inside one home good value.' },
      { q: 'Can I add a screen or renew later?', a: 'In most cases, yes. [Message the team](/contact/) with your current plan and they explain how to add a screen or extend.' },
      { q: 'Does it renew on its own?', a: 'No. This website keeps no card details, so nothing renews automatically. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which player app is the right one?', a: 'It varies by device. When you order, the team suggests a player that runs well on your model, and the [login help](/support/getting-started/#login-details) explains what each app type needs.' },
      { q: 'Can I watch when I travel?', a: 'Yes. The login works on any internet connection, provided you stay within the number of screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How do I receive my login?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is the setup hard?', a: 'Not at all. Install a player, enter your details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can walk you through it live.' },
      { q: 'Is there a programme guide?', a: 'Yes, the EPG is included and appears in apps that support it. If it looks empty, the [blank guide fix](/support/troubleshooting/#blank-guide) will help.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your selection from the [pricing page or order form](/order/). The team confirms the payment options and activates your line inside the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you may ask for a refund. The conditions are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much internet speed do I need?', a: 'About 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) walks through every check.' },
      { q: 'A channel will not open. What should I do?', a: 'Open two other channels to rule out your line, restart the app, then [send us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any time. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the free trial really free?', a: 'Yes, and no card is needed. The team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'The live channels you really watch, the TV guide, and the picture on your own device and line. Write your must-have channels in the form, and read the [plan guide](/blog/pick-the-right-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial is over?', a: 'You are not charged. If you like it, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I try it on a MAG box?', a: 'Yes. Select “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'How much is one credit worth?', a: 'One credit equals one month of service for one client connection. A 12-month single-screen line uses 12 credits; a 3-month two-screen line uses 6.' },
  { q: 'Who decides my customers’ prices?', a: 'You do. The [margin calculator](/reseller/#calculator) gives a quick estimate of what you earn.' },
  { q: 'How do I get access to the panel?', a: 'Pick a credit pack and send the request on WhatsApp. As soon as payment is confirmed, the team opens your panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are their first contact. The IPTVFlag team supports you 24/7 on WhatsApp, and your customers can follow the free public [setup guides](/installation/).' },
];
