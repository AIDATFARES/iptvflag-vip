import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVFlag Setup Guides: Install IPTV on 10 Devices';
const description =
  'IPTVFlag setup guides for 10 devices: Firestick, Samsung and LG TVs, Apple TV, MAG, phones and computers, with clear Xtream, M3U and portal steps and 24/7 help.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Setup guides', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Setup guides"
        title="Set up IPTVFlag on your device"
        lead="Pick the device you watch on and follow its guide, from downloading a player to the first channel. Most setups take a few minutes. If your screen differs from the steps, the IPTVFlag team can talk you through it on WhatsApp at any hour, and the [support centre](/support/) covers the usual errors."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} steps · {gd.device.store ? gd.device.store : 'Portal login, no app to install'}</p>
                        <span className="text-link">Read the guide <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Get ready" title="Have these three things at hand" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your login details</h3>
              <p>We send them when your plan or trial starts: an <Link href="/support/getting-started/#login-details">Xtream Codes login or an M3U link</Link>, or a MAG portal address.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>A stable connection</h3>
              <p>
                Allow roughly 10 Mbps for each Full HD screen and 25 Mbps or more for 4K. A cable beats Wi-Fi, as the <Link href="/blog/stop-iptv-buffering/">buffering guide</Link> shows.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A player app</h3>
              <p>When you <Link href="/order/">order</Link> or ask for a <Link href="/free-trial/">free trial</Link>, we name a player that suits your hardware.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Want someone to guide you live?"
        text="Send your device model through the [contact page](/contact/) and a team member walks you through each screen."
        primary={{ href: '/pricing/', label: 'Compare plans' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Get live help"
      />
    </>
  );
}
