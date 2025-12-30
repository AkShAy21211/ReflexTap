import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import AnalyticsProvider from '@/components/AnalyticsProvider';

export const metadata: Metadata = {
  title: 'ReflexTap',
  description: 'An addictive reflex game to test your timing.',
  manifest: '/manifest.json',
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
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png"></link>
        
        {/*
          ** HOW TO ADD GOOGLE ADSENSE **
          To enable real ads, you need a Google AdSense account. Once approved,
          you will get a script tag that looks like this. Paste it here and replace
          'ca-pub-your-id' with your actual publisher ID from AdSense.
          
          Example:
          <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-your-id" crossorigin="anonymous"></script> 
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
