'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: dark flag on a sky-blue tile (same drawing as public/brand/iptvflag-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="fl-logo__mark">
      <rect width="64" height="64" rx="14" fill="#62b8f5" />
      <rect x="17" y="11" width="4" height="43" rx="2" fill="#1a110d" />
      <path d="M21 13 C 29 9 35 17 43 13 C 47 11 49 12 51 13 L 51 31 C 49 30 47 29 43 31 C 35 35 29 27 21 31 Z" fill="#1a110d" />
      <path d="M28 16 L 28 27 L 37 21.5 Z" fill="#e6c9a8" />
    </svg>
  );
}

/** IPTVFlag logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="IPTVFlag, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">IPTV</span>
        <span className="mi-logo__sub">Flag</span>
      </span>
    </Link>
  );
}
