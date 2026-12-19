import type { Metadata } from 'next';
import { Montserrat, Prata } from 'next/font/google';

import { CookieBanner } from '@/components/CookieBanner';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { PrivacyModal } from '@/components/PrivacyModal';
import { SiteProvider } from '@/context/site';
import { SITE } from '@/content/site';

import './globals.css';

/* Á (U+00C1) sits in the latin subset, so Álom renders without latin-ext;
   Montserrat takes it anyway for the wider punctuation set in body copy. */
const montserrat = Montserrat({
  variable: '--font-montserrat',
  weight: ['400', '500', '600'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const prata = Prata({
  variable: '--font-prata',
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://alomsaunas.co.uk';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE.title,
  description: SITE.description,
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE.name,
    title: SITE.ogTitle,
    description: SITE.ogDescription,
  },
  twitter: { card: 'summary_large_image', title: SITE.ogTitle, description: SITE.ogDescription },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE.name,
  description: SITE.description,
  url: siteUrl,
  email: SITE.email,
  telephone: '+44 113 487 5942',
  areaServed: SITE.areaServed,
  address: { '@type': 'PostalAddress', addressCountry: 'GB' },
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html className={`${montserrat.variable} ${prata.variable}`} lang="en">
    <body>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <SiteProvider>
        <Nav />
        {children}
        <Footer />
        <CookieBanner />
        <PrivacyModal />
      </SiteProvider>
    </body>
  </html>
);

export default RootLayout;
