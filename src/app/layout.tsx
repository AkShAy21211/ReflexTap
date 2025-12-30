import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import AnalyticsProvider from '@/components/AnalyticsProvider';

export const metadata: Metadata = {
  title: 'ReflexTap',
  description: 'An reflex game to test your timing.',
  manifest: '/manifest.json',
  icons: {
    icon: '/logo.png',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} dark`}>
      <head>
        <meta name="theme-color" content="#8A2BE2" />
        {/*
          ** HOW TO ADD GOOGLE ADSENSE (PART 1) **
          1. From your AdSense account, get your site verification script tag.
          2. It will look like: <script async src="..." data-ad-client="ca-pub-YOUR_ID" ...></script>
          3. Paste that entire script tag right below this comment.
        */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4305747099335984"
     crossOrigin="anonymous"></script>
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png"></link>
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
