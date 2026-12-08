import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVFlag Features: 4K, EPG, VOD & 3 Login Types';
const description =
  'IPTVFlag features: the best IPTV subscription with 50,000+ channels, 200,000+ VOD movies & series, 4K, an EPG guide, three login types and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV arranged like a real programme guide',
    text: 'Channels are grouped by type and country, each with its logo and the programme on air. Jump between sport, news and entertainment with the remote and keep favourites at the top.',
    points: ['50,000+ live channels', 'What is on now and next, from the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/fl-03.webp',
    alt: 'IPTVFlag player with local stations listed beside a live news report',
    w: 1592,
    h: 816,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD movies and series when live TV can wait',
    text: 'Films and series sit on their own shelves with posters and ratings. Episodes are grouped by season, and most players pick up from the minute you stopped.',
    points: ['Films and full series', 'Posters, ratings and summaries', 'Resume from where you stopped in most apps'],
    image: '/images/player/fl-01.webp',
    alt: 'IPTVFlag movie category with a grid of film posters, years and ratings',
    w: 1599,
    h: 818,
    raw: true,
  },
  {
    eyebrow: 'All your screens',
    title: 'One subscription for TV, laptop and phone',
    text: 'Put the player on every device at home. Your plan sets how many stream together, so a match, a drama and a cartoon can all run at once.',
    points: ['1, 2 or 3 screens at the same time', 'Smart TVs, sticks, MAG, phones and computers', 'A separate setup guide for each device'],
    image: '/images/sections/fl-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all playing IPTVFlag',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with IPTVFlag"
        lead="IPTVFlag bundles live TV, a VOD library, a programme guide and three login types in one subscription. This page explains what each part means day to day, before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight features inside every plan" id="all-features-title">
            Each one is included in every [plan](/pricing/), whatever the length or the number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Sign-in methods" title="Three login types to choose from" id="login-title">
            We send the login type that fits your device. The [getting started help](/support/getting-started/#login-details) explains each one further.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in the groups, the EPG and the VOD library together, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>A single web address that nearly any player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the MAC address of the box. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own TV"
        text="Request a [free trial](/free-trial/), or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
