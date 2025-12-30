import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import AnalyticsProvider from '@/components/AnalyticsProvider';

export const metadata: Metadata = {
  title: 'ReflexTap',
  description: 'A reflex game to test your timing.',
  manifest: '/manifest.json',
  icons: {
    icon: '/icons/logo.png',
    apple: '/icons/icon-192x192.png',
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

        {/* Google AdSense Site Verification */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4305747099335984"
          crossOrigin="anonymous"
        />

        {/* Apple Touch Icon */}
        <link
          rel="apple-touch-icon"
          href="/icons/icon-192x192.png"
        />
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
