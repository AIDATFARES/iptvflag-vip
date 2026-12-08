import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVFlag About Us: 4K IPTV for USA, Canada & Europe';
const description =
  'IPTVFlag (IPTV Flag) is a best-value IPTV service with 50,000+ channels and 200,000+ VOD in 4K for the USA, Canada and Europe. Meet the team and try it free.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public, so you decide with every fact in front of you.' },
  { icon: 'devices', title: 'Hardware you own', text: 'The service plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [setup guide](/installation/) deals with one device, so you read only the steps that matter to you.' },
  { icon: 'chat', title: 'People who reply', text: 'Your message reaches a team member who looks at your real setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About IPTVFlag, the IPTV service behind the flag"
        lead="IPTVFlag (also written IPTV Flag or Iptvflag) is a [4K IPTV service](/features/) for people who want live TV, sport and films without a cable contract, a dish on the wall or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/fl-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What IPTVFlag does</h2>
            <p>
              We send live channels and a VOD library to your home over the internet, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, type in the login we send, and the line-up appears sorted by type and country.
            </p>
            <h2>Why a flag?</h2>
            <p>
              A flag marks a place everyone can find. That is the idea: one clear home for sport, news, films and shows from many countries, wherever you watch. Most households now stream on several screens at once, so we keep <Link href="/pricing/">plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and describe every step in everyday words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="IPTVFlag in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four things we stick to" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Aimed at the USA, Canada and Europe</h2>
          <p>
            Our viewers are in the USA, Canada and Europe, so national and local channels from those regions sit beside packages from the rest of the world. Hunting for something specific? Look at the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Room for resellers</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, which brings a personal panel and credit packs priced by volume.
          </p>
          <h2>Content owners come first</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Browse the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to speak to a person first?" text="Write to IPTVFlag on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
