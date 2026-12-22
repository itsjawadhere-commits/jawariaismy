'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'home' },
  { href: '/letters-and-poems', label: 'letters & poems' },
  { href: '/things-i-noticed', label: 'impressions' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="dock" aria-label="main">
      {LINKS.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
