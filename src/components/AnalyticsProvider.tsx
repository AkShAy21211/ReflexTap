"use client";

import { useEffect } from 'react';
import { analytics } from '@/firebase/client';

/**
 * This component is responsible for ensuring that Firebase Analytics is initialized
 * on the client side. It doesn't render anything itself, but it triggers the
 * Firebase initialization logic in `firebase/client.ts`.
 */
export default function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // This effect will run once on the client, which is enough to
    // initialize Firebase and Analytics.
    analytics;
  }, []);

  return <>{children}</>;
}
