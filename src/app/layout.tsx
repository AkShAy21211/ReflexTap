import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import AnalyticsProvider from '@/components/AnalyticsProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://reflextap.devluz.com'),
  title: {
    default: 'ReflexTap - A Fun and Addictive Reflex Game',
    template: `%s | ReflexTap`,
  },
  description: 'Test your timing and concentration with ReflexTap, a simple, engaging, and fun reflex-based game. How long can you keep your streak alive?',
  openGraph: {
    title: 'ReflexTap - A Fun and Addictive Reflex Game',
    description: 'Test your timing and reflexes in this simple and addictive web game.',
    url: 'https://reflextap.devluz.com',
    siteName: 'ReflexTap',
    images: [
      {
        url: '/og-image.png', 
        width: 1200,
        height: 630,
        alt: 'ReflexTap Game Interface',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ReflexTap - How Fast Are Your Reflexes?',
    description: 'Tap at the perfect moment to build your streak in this challenging reflex game.',
    images: ['/og-image.png'],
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
  alternates: {
    canonical: 'https://reflextap.devluz.com',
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
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
    >
      <head>
        <meta name="theme-color" content="#8A2BE2" />
        <meta name="google-site-verification" content="4J_mpmGpQ3XDYazr86z886TDQ2zEVsuf8Owv8bQAI54" />
        <link rel="shortcut icon" href="/favicon.svg" sizes="any" />
        <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml"/>
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4305747099335984"
     crossOrigin="anonymous"></script>

      </head>

      <body className="font-sans antialiased">
        <AnalyticsProvider>
          {children}
        </AnalyticsProvider>
        <Toaster />
      </body>
    </html>
  );
}
