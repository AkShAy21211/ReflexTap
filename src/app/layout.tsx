import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import AnalyticsProvider from '@/components/AnalyticsProvider';

export const metadata: Metadata = {
  title: 'ReflexTap',
  description: 'A game to test your timing.',
  icons: {
    icon: '/icons/icon-192x192.png',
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
        <link rel="manifest" href="/manifest.json" />

        {/* 
          ** HOW TO ADD GOOGLE ADSENSE (PART 1) **
          1. Get your AdSense "Publisher ID" (e.g., ca-pub-XXXXXXXXXXXXXXXX).
          2. In your AdSense dashboard, find the script tag for your site.
          3. Paste the entire script tag below this comment.
        */}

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
