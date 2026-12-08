import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVFlag on Any Device: Firestick, Smart TV, Phone';
const description =
  'IPTVFlag works on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac. Best IPTV subscription for the screens you own.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Compatible devices"
        title="Which devices play IPTVFlag"
        lead="IPTVFlag runs inside player apps, so almost any recent TV, stick, set-top box, phone, tablet or computer can play it. Find your device, see which app store it uses and open its [setup guide](/installation/). One plan covers every device; the screen count decides how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Your device is not listed? Anything that can run a player able to read Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before you order, or see how <Link href="/support/getting-started/#login-details">login types</Link> differ.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device to use?"
        text="Tell the [IPTVFlag team](/contact/) what is connected to your TV and we will suggest the smoothest choice. The [login help](/support/getting-started/#login-details) compares the options as well."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
