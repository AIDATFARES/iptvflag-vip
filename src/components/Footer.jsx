import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
            <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Which plan fits your home?</p>
            <p>Tell us what you watch on and what you follow. Someone answers on WhatsApp whatever the hour.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Write on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">IPTVFlag</Link> (IPTV Flag) is an IPTV service with <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series for the Smart TV, stick, phone or computer in your home. <Link href="/pricing/">Plans start at $35</Link>, and the <Link href="/support/">support team</Link> answers day and night.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} IPTVFlag. All rights reserved.</p>
          <p>Names of devices, apps and channels belong to their owners and are used only to describe what works with the service.</p>
        </div>
      </div>
    </footer>
  );
}
