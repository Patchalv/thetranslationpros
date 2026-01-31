import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://thetranslationpros.com'),
  title: 'Translation Pros - Professional Translation Services',
  description: 'With more than thirty years of experience, Translation Pros provides top-quality translations, localisation and editing services to businesses and individuals.',
  openGraph: {
    siteName: 'Translation Pros',
    locale: 'en_IE',
    type: 'website',
    url: 'https://thetranslationpros.com',
    title: 'Translation Pros - Professional Translation Services',
    description: 'Professional translation, localisation and editing services in Ireland. Over 30 years experience.',
  },
  twitter: {
    card: 'summary',
    title: 'Translation Pros - Professional Translation Services',
    description: 'Professional translation, localisation and editing services in Ireland. Over 30 years experience.',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': ['LocalBusiness', 'TranslationService'],
              name: 'Translation Pros',
              description: 'Professional translation, localisation and editing services in Ireland. Over 30 years experience.',
              url: 'https://thetranslationpros.com',
              telephone: '+353872036792',
              email: 'penelope@thetranslationpros.com',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Carrick-on-Suir',
                addressRegion: 'Co. Tipperary',
                addressCountry: 'IE',
              },
              areaServed: ['Ireland', 'Spain', 'Europe'],
              knowsLanguage: ['en', 'es', 'fr', 'pt', 'it', 'de'],
              founder: {
                '@type': 'Person',
                name: 'Penelope Eades Alvarez',
              },
              foundingDate: '2016',
            }),
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
