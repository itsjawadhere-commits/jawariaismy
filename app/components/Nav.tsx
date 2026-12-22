'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'home' },
  { href: '/letters-and-poems', label: 'letters & poems' },
  { href: '/things-i-noticed', label: 'impressions' },
];

export function NavLinks() {
  const pathname = usePathname();

  return LINKS.map(({ href, label }) => (
    <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
      {label}
    </Link>
  ));
}

export default function Nav() {
  return (
    <nav className="top-nav" aria-label="main">
      <NavLinks />
    </nav>
  );
}
