import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import Script from 'next/script';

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
          ** STEP 1: ADD YOUR ADSENSE SCRIPT HERE (For Display Ads) **
          To enable real ads, you need a Google AdSense account. Once approved,
          you will get a script tag that looks like this. Paste it here and replace
          'ca-pub-your-id' with your actual publisher ID from AdSense.
          
          Example:
          <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-your-id" crossorigin="anonymous"></script> 
        */}

        {/* 
          ** STEP 2: GOOGLE PUBLISHER TAG (For Rewarded Ads) **
          This script is necessary for displaying rewarded video ads from Google Ad Manager.
        */}
        <Script async src="https://securepubads.googlesyndication.com/tag/js/gpt.js" strategy="lazyOnload" />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
