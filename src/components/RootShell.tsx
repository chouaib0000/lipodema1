import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/montserrat/latin-400.css';
import '@fontsource/montserrat/latin-500.css';
import '@fontsource/montserrat/latin-600.css';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/noto-naskh-arabic/arabic-400.css';
import '@fontsource/noto-naskh-arabic/arabic-700.css';
import '../app/globals.css';
import { ALTERNATES } from '../seo/alternates';
import Header from './Header';
import Footer from './Footer';
import Chatbot from './LazyChatbot';
import WhatsAppButton from './WhatsAppButton';
import MobileActionBar from './MobileActionBar';
import ClientEffects from './ClientEffects';
import GsapReveal from './GsapReveal';
import MarketingTags from './MarketingTags';
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootShell({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    // One root layout per language: crawlers and screen readers get the right lang without JavaScript.
    <html lang={lang}>
      <head>
        <MarketingTags />
      </head>
      <body>
          <ClientEffects />
          <GsapReveal />
          <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:rounded">
            Aller au contenu
          </a>
          <div className="min-h-screen bg-white">
            <Header alternates={ALTERNATES} />
            <main id="contenu" className="pt-[calc(4rem+env(safe-area-inset-top))] xl:pt-[112px]">
              {children}
            </main>
            <Footer alternates={ALTERNATES} />
            <Chatbot />
            <WhatsAppButton />
            <MobileActionBar />
          </div>
        {/* Real-user Core Web Vitals in the Vercel dashboard (Project → Speed Insights) */}
        <SpeedInsights />
      </body>
    </html>
  );
}
