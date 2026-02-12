import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Navbar, Footer } from '@/components/layout';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rootsandroutes.com'),
  title: {
    default: 'Roots & Routes - Discover the World',
    template: '%s | Roots & Routes',
  },
  description:
    'Your trusted companion for unforgettable travel experiences. Book stays, tours, guides, flights, and student housing all in one place.',
  keywords: [
    'travel',
    'tourism',
    'hotels',
    'flights',
    'guides',
    'tours',
    'vacation',
    'holiday',
    'accommodation',
    'travel booking',
  ],
  authors: [{ name: 'Roots & Routes' }],
  creator: 'Roots & Routes',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://rootsandroutes.com',
    title: 'Roots & Routes - Discover the World',
    description:
      'Your trusted companion for unforgettable travel experiences. Book stays, tours, guides, flights, and student housing all in one place.',
    siteName: 'Roots & Routes',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Roots & Routes - Travel Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roots & Routes - Discover the World',
    description:
      'Your trusted companion for unforgettable travel experiences. Book stays, tours, guides, flights, and student housing all in one place.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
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
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

