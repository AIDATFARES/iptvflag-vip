import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“IPTVFlag”, “we”, “us”)` : 'IPTVFlag (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'IPTVFlag Terms of Service: Orders, Screens, Refunds',
    metaDescription: 'IPTVFlag terms of service in plain English: how orders and activation work, the screen limit, household use, refunds and support, stated before you subscribe.',
    description: 'The rules for using this website and for buying an IPTVFlag plan.',
    sections: [
      { h: '1. Who is covered', p: [`These terms apply to every visitor of ${domain} and to every subscription supplied by ${operator}. By placing an order you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the service is', p: ['IPTVFlag provides access to an internet television service. Once your order is confirmed we send login details, which you type into a compatible player app made by a third party. We do not make, sell or control those apps.', 'Channels and VOD titles change over time. If one channel matters to you, ask the [team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website does not take payments.', facts.paymentMethods.length ? `We accept: ${facts.paymentMethods.join(', ')}.` : 'The team lists the available payment methods in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a fixed number of screens play at the same time. You can install the player on more devices, but only that number may stream together.', 'Your login belongs to your household. Passing it to people outside your home, reselling it or publishing it online is forbidden, and such lines may be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Lawful use', p: ['You agree not to use the service for anything illegal, not to disturb its operation, not to record or redistribute streams and not to get around technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, yet what you experience also depends on your internet line, your device and third-party apps that we do not control. We cannot promise access without interruption.'] },
      { h: '8. Copyright', p: ['We respect content owners. Our [DMCA & Copyright Policy](/dmca/) describes how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law permits, IPTVFlag is not liable for indirect or consequential loss arising from use of the service. Your statutory consumer rights remain intact.'] },
      { h: '10. Changes to the terms', p: ['We may update these terms from time to time. The date at the top of this page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'IPTVFlag Privacy Policy: No Accounts, No Tracking',
    metaDescription: 'IPTVFlag privacy policy: no accounts or tracking cookies, forms that only open WhatsApp, the little subscription data kept and how to use your data rights.',
    description: 'What this website and the IPTVFlag team collect, why we collect it and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website gathers', p: ['There are no customer accounts, and the site does not save what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send inside WhatsApp.', 'Our hosting provider may process routine technical data such as the IP address, the browser type and the pages requested, in order to deliver the site safely.'] },
      { h: '3. Cookies and browser storage', p: ['We set no advertising or analytics cookies. The site keeps one session flag in your browser so that the WhatsApp tip stays closed once you dismiss it. If that changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you write to us on WhatsApp we can see your number, your profile name and your messages, and we use them to answer, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how messages are processed.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and meet legal duties, and are then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers needed to operate the service, or when a law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or erase your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['We may amend this policy. The “last updated” date shows which version is current.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'IPTVFlag 5-Day Refund Policy for Technical Faults',
    metaDescription: 'IPTVFlag refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for a refund. Full steps and conditions.',
    description: 'When an IPTVFlag plan qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Time to resolve'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be repaired in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request one, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When no refund is due', p: ['Refunds cover faults on our side that support cannot fix. They normally do not apply when the cause is a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us the chance to fix it', p: ['Most problems, such as a [login error](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/stop-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds return by the original payment method where possible. The timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy changes the rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'IPTVFlag DMCA and Copyright Policy: How to Send a Notice',
    metaDescription: 'IPTVFlag DMCA and copyright policy: how rights holders submit a notice, what it must contain, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with IPTVFlag, and how counter-notices are dealt with.',
    sections: [
      { h: '1. Where we stand', p: ['IPTVFlag respects content owners and expects its customers to do the same. We review every copyright notice and act on the valid ones, which can mean removing or disabling access to the material.'] },
      { h: '2. Submitting a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel concerned, described clearly enough for us to find it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was taken down by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscription of anyone who infringes copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this site belong to their owners and are used only to describe [compatibility](/devices/). Mentioning them does not suggest endorsement.'] },
    ],
  },
};
