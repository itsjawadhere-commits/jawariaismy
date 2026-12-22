import type { Metadata } from 'next';
import './globals.css';
import { gloock, figtree, notoNastaliqUrdu } from './fonts';
import TabTitle from './components/TabTitle';
import Nav from './components/Nav';
import BackToTop from './components/BackToTop';
import AmbientParticles from './components/AmbientParticles';
import SiteFireworks from './components/SiteFireworks';
import BackgroundMusic from './components/BackgroundMusic';
import ChristmasLights from './components/ChristmasDecor';
import { SEASON_SCRIPT } from './lib/christmas';

export const metadata: Metadata = {
  title: '31 March | Jawaria',
  description: 'A collection of moments, promises, and things left unsaid — for Jawaria.',
  robots: {
    // This is a private, personal page for one specific person — it has no
    // reason to show up in search results or get crawled/indexed anywhere.
    index: false,
    follow: false,
  },
  openGraph: {
    title: '31 March | Jawaria',
    description: 'A collection of moments, promises, and things left unsaid — for Jawaria.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '31 March | Jawaria',
    description: 'A collection of moments, promises, and things left unsaid — for Jawaria.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning // SEASON_SCRIPT sets data-season before hydration
      className={`${gloock.variable} ${figtree.variable} ${notoNastaliqUrdu.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SEASON_SCRIPT }} />
      </head>
      <body>
        <TabTitle />
        <ChristmasLights />
        <AmbientParticles />
        <SiteFireworks />
        {children}
        <Nav />
        <BackToTop />
        <BackgroundMusic />
      </body>
    </html>
  );
}

