'use client';

import posthog from 'posthog-js';
import { PostHogProvider as PHProvider } from 'posthog-js/react';
import { useEffect } from 'react';
import PostHogListeners from '@/components/PostHogListeners';

export default function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com',
        capture_pageview: 'history_change',
        capture_pageleave: true,
        capture_exceptions: true,
      });
    }
  }, []);

  return (
    <PHProvider client={posthog}>
      <PostHogListeners />
      {children}
    </PHProvider>
  );
}
