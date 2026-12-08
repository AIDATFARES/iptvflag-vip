import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'IPTVFlag · Best IPTV Service for USA, Canada & Europe';
const description =
  'IPTVFlag (IPTV Flag): looking for the best IPTV subscription? Get 50,000+ channels and 200,000+ VOD in 4K, a free trial and 24/7 WhatsApp help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: framed player screenshot on the left, text on the right */}
      <section className="mi-hero" aria-labelledby="hero-title">
        <div className="container mi-hero__inner">
          <div className="mi-hero__copy hero-enter">
            <p className="mi-hero__pill">
              <b>4K</b> {lowestMonthly ? `Plans from ${lowestMonthly} a month` : 'One flag, every channel'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">IPTVFlag:</span> 50,000+ live channels and 200,000+ VOD titles in one IPTV subscription
            </h1>
            <p className="lead">
              IPTVFlag (also written IPTV Flag) puts <Link href="/channels/">live sport, news and TV from every region</Link> next to a huge film and series library, in 4K where the source offers it. Add a player app to a <Link href="/devices/">screen you already own</Link>, follow the <Link href="/installation/">setup guide</Link> for it and you are watching the same evening.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Compare plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free on WhatsApp
                </WhatsAppButton>
              )}
            </div>
            <ul className="mi-hero__points">
              <li><Icon name="spark" /> 4K and Full HD streams</li>
              <li><Icon name="screens" /> Up to 3 screens at once</li>
              <li><Icon name="chat" /> Help any hour of the day</li>
            </ul>
          </div>

          <div className="mi-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/player/fl-hero.webp"
                alt="IPTVFlag player showing a UK sports channel list beside a live football match"
                width={1599}
                height={816}
                sizes="(max-width: 960px) 100vw, 620px"
                priority
                unoptimized
              />
            </div>
            <span className="mi-hero__float mi-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="mi-hero__float mi-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* Facts strip */}
      <section className="specs" aria-label="IPTVFlag at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Choose your plan" title="Three IPTV plans: 3, 6 or 12 months" id="plans-title">
            Every plan opens the whole [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the EPG guide and [help on WhatsApp](/support/). The longer you commit, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Three steps from checkout to your first match" id="how-title">
            There is no installer visit, no dish and no rented box. A [compatible device](/devices/) and your home internet are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="A look at IPTVFlag on a real player app" id="gallery-title">
            Plain screen captures with nothing retouched: channel lists with a live feed, sports packages, news networks and a movie shelf. All of it sits behind one [IPTVFlag plan](/pricing/); the [channels page](/channels/) shows how the groups are laid out.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want this on your own TV tonight?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, confirm your <Link href="/devices/">device</Link>, or ask us whether the channel you follow is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Open the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is inside" title="Live channels and on-demand titles, filed by topic" id="cats-title">
            Football, films, news, cartoons and international TV all have a home of their own, so finding the right game or the next episode takes a few taps.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Compatible devices" title="Your current TV, stick or phone is enough" id="devices-title">
            IPTVFlag plays inside a player app on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Each one has a written guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">See every device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Reseller program</span>
              <h2 id="resell-title">Start your own IPTV business with IPTVFlag supplying it</h2>
              <p className="lead">
                Buy credits in bulk, create lines for your own customers in a panel and set whatever retail price you like. One credit equals one month on one connection, and the smallest pack is {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">View reseller packs <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>One panel</strong> to add, renew and follow every customer line</span></li>
              <li><Icon name="coins" /> <span><strong>Bulk credits</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>WhatsApp backup</strong> from the IPTVFlag team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="Quick answers" title="What people ask before they subscribe" id="faq-title">
              The most common questions in a few lines. The [complete FAQ](/faq/) and the [support centre](/support/) cover the rest.
            </SectionHead>
            <div className="faq-foot">
              <p>Your question is not here?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Ask us directly</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="Read more" title="Two long guides worth bookmarking" id="blog-title">
            Detailed, practical reading for new subscribers. Browse both on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Kick-off is closer than you think"
        text="Pick a plan today, or [request a free trial](/free-trial/) and see the picture on your own TV before paying."
        primary={{ href: '/pricing/', label: 'See IPTVFlag plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
