// Metadata shared by every root layout (one per language, see src/app/(fr), (ar), (en), (es)).
import type { Metadata, Viewport } from 'next';
import { SITE } from '../config/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  authors: [{ name: SITE.doctor, url: `${SITE.url}/parcours/` }],
  creator: SITE.doctor,
  formatDetection: { telephone: false },
  icons: { icon: SITE.logo, apple: '/apple-touch-icon.png' },
  manifest: '/site.webmanifest',
  // "Add to Home Screen" on iPhone opens the site full-screen, like an app
  appleWebApp: { capable: true, title: 'Lipœdème Maroc', statusBarStyle: 'default' },
  other: {
    'geo.region': 'MA-06',
    'geo.placename': 'Casablanca',
    'geo.position': `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};
