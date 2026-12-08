/** Marketing content blocks. Every claim here must stay accurate for IPTVFlag. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'Domestic leagues, cup ties and international breaks, with the kick-off time showing in the guide well before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NFL, NHL and MLB', text: 'League networks and one channel per game, so tonight’s fixture is easy to find even on a crowded schedule.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Grand prix weekends, boxing cards and MMA events are grouped together and ready when the event goes live.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Recent releases and older favourites across 200,000+ VOD titles, each shown with a poster, a rating and a short summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Every show is split into seasons and episodes, so you can begin at the pilot or pick up from last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K corner', text: 'Ultra HD channels and titles share one section, and Full HD versions sit nearby for slower connections and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News that never signs off', text: 'National and international news channels on air all day, from the morning bulletin to breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their local affiliates sorted by city, each one showing the current programme and the next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and lifestyle', text: 'Nature, travel, cooking, reality and music channels for the evenings without a match.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ programming live in their own groups, and most player apps can lock them apart from adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and family-friendly movies in the VOD library, ready for a Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful when a household watches in more than one language.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send it on WhatsApp', text: 'Your selection becomes a ready-to-send message. When payment is agreed, your [login details](/support/getting-started/#login-details) arrive in that same chat.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Install and press play', text: 'Open the [guide for your device](/installation/), enter the login and the channel list loads. If you get stuck, someone is online to help.', href: '/installation/', cta: 'Find your setup guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'fl-01': [1599, 818], 'fl-02': [1598, 821], 'fl-03': [1592, 816], 'fl-04': [1599, 820], 'fl-05': [1594, 820],
  'fl-06': [1599, 814], 'fl-07': [1596, 815], 'fl-08': [1599, 816], 'fl-09': [1599, 812], 'fl-10': [1599, 816],
  'fl-11': [1599, 813], 'fl-12': [1599, 811], 'fl-13': [1599, 812], 'fl-hero': [1599, 816],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1599, 816];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'netflix-shelf', tag: 'Movies', image: S('fl-01'), title: 'A poster shelf of streaming films', text: 'Movie posters in a grid, each with a year and a rating, beside the list of film categories.' },
  { id: 'abc-local', tag: 'Networks', image: S('fl-02'), title: 'A network and its local stations', text: 'A US network group listed city by city, with a street-level live feed playing on the right.' },
  { id: 'cbs-local', tag: 'Networks', image: S('fl-03'), title: 'Local news with the guide next to it', text: 'A local-station list on the left and a live news report in the player window.' },
  { id: 'nbc-local', tag: 'Networks', image: S('fl-04'), title: 'Another network, another city list', text: 'Station channels with what is on now written under each name, and a drama scene playing.' },
  { id: 'nfl-package', tag: 'American football', image: S('fl-05'), title: 'An NFL package, one channel a game', text: 'Replay channels numbered one after another, with a game and its scoreboard on screen.' },
  { id: 'mlb-package', tag: 'Baseball', image: S('fl-06'), title: 'Baseball package listing', text: 'Game channels for a baseball package, with a pitcher shown while no live game is on.' },
  { id: 'nba-package', tag: 'Basketball', image: S('fl-07'), title: 'Basketball games on separate channels', text: 'A package of NBA channels with a summer-league game playing in the preview.' },
  { id: 'news-group', tag: 'News', image: S('fl-08'), title: 'A news network category', text: 'A news group with programme titles and times, and a drama clip in the player.' },
  { id: 'world-news', tag: 'News', image: S('fl-09'), title: 'Round-the-clock news channels', text: 'Business and general news channels, with a live bulletin and its headline bar on screen.' },
  { id: 'mercy', tag: 'Film', image: S('fl-10'), title: 'A film playing from the VOD library', text: 'The player in full view with the film categories listed on the left.' },
  { id: 'spiderman', tag: 'Film', image: S('fl-11'), title: 'A 4K movie in progress', text: 'A superhero sequel from the 4K movies category, with the seek bar and controls visible.' },
  { id: 'kids', tag: 'Family', image: S('fl-12'), title: 'Kids’ and animated titles', text: 'An animated special playing from a kids’ category in the film list.' },
  { id: 'drama', tag: 'Premium', image: S('fl-13'), title: 'Premium streaming dramas', text: 'A drama from a streaming-service category, with the player controls under the picture.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'served regions' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K picture', text: 'A lot of channels and titles stream in 4K and the rest in Full HD. What you see also depends on your device and [your connection speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide that works', text: 'The [EPG](/support/troubleshooting/#blank-guide) loads in supported apps, so the evening’s schedule is a scroll away.' },
  { icon: 'devices', title: 'No new hardware', text: 'Install a player app on a [screen you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to sign in', text: 'Xtream Codes, an M3U link or a MAG portal. The [getting started help](/support/getting-started/#login-details) tells you which one your app wants.' },
  { icon: 'grid', title: 'Channels in tidy groups', text: 'Sport, news, films, kids and international TV are split by type and country, so the [line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: 'Up to 3 screens together', text: 'Install the app on as many devices as you like. The [screens on your plan](/pricing/) decide how many play at the same time.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Write to the [support team](/support/) at any hour and a person looks at your setup, not an automatic reply.' },
  { icon: 'gift', title: 'Test before you buy', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and internet line.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'Watch IPTVFlag on your own screen with a [free trial](/free-trial/) before any payment.' },
  { icon: 'plans', title: 'Clear prices', text: '[Every plan](/pricing/) shows its total, its length and its screens. No contract, no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels from every part of the world.' },
];
