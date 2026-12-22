import { Figtree, Gloock, Noto_Nastaliq_Urdu } from 'next/font/google';

// next/font/google downloads these once at build time and self-hosts the
// files alongside the rest of the app's static assets — no <link> tags to
// fonts.googleapis.com/fonts.gstatic.com at request time, no extra DNS/TLS
// round trip in the critical path, and no layout shift while the browser
// waits on a third-party font request. Each font exposes a CSS variable
// that globals.css reads instead of hardcoded font-family strings.

export const gloock = Gloock({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

export const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-text',
  display: 'swap',
});

export const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  variable: '--font-urdu',
  display: 'swap',
});
