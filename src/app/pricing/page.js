import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'IPTVFlag Pricing: Best IPTV Plans from $5.83/mo';
const description =
  'IPTVFlag pricing: the best IPTV subscription from $5.83 a month with 50,000+ channels, 200,000+ VOD in 4K, 1 to 3 screens, a free trial and a 5-day refund.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="IPTVFlag pricing: three plans, up to three screens"
        lead="All IPTVFlag plans carry the same 50,000+ [live channels](/channels/), the 200,000+ VOD library, 4K and Full HD, the EPG guide and 24/7 WhatsApp help. You pick only the length and the number of screens, and a longer plan costs less per month."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Compare plans" title="Choose how long and how many screens" id="all-title">
            Flip the switch to change the screens and every price updates. A 2-screen plan costs 10% less than two 1-screen plans.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Rather choose one step at a time?" id="builder-title">
            Pick the screens, then the months. The total, the monthly cost and the WhatsApp message change with each click, and the button sends your exact plan to the team.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before paying" title="Try it free first" id="inc-title">
              Give the team your device and the channels you cannot do without, and trial access comes back on WhatsApp. No card, no obligation. Still comparing? Our [plan guide](/blog/pick-the-right-iptv-plan/) explains how to choose.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Get a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Write on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Selling to your own customers?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> works with credit packs from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Plans and payment, answered" id="pfaq-title">
            Looking for more? The [full FAQ](/faq/) also covers devices, setup and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Torn between two plans?"
        text="Tell us who watches and on which screens and we will name the right plan. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Go to the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
