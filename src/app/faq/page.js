import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVFlag FAQ: Trial, Channels, Devices & Refunds';
const description =
  'IPTVFlag FAQ: quick answers on the free trial, 50,000+ channels, 4K, 1 to 3 screens, devices, Xtream, M3U and MAG logins, payment and the 5-day refund.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="IPTVFlag FAQ: answers before you subscribe"
        lead="What customers ask most, before and after subscribing, sorted by topic. Longer fixes are in the [support centre](/support/)."
      >
        <nav aria-label="FAQ topics" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            Want it step by step? Each device has its own <Link href="/installation/">setup guide</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Still have a question?"
        text="A person answers on WhatsApp at any hour, or use the [contact form](/contact/)."
        primary={{ href: '/free-trial/', label: 'Get a free trial' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
