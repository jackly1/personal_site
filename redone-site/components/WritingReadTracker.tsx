'use client';

import { useEffect } from 'react';
import { capture } from '@/lib/analytics';

const DEPTHS = [25, 50, 75, 100] as const;

export function WritingReadTracker({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  useEffect(() => {
    capture('writing_opened', { slug, title });

    const seen = new Set<number>();
    const measure = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const depth =
        scrollable <= 0
          ? 100
          : Math.min(100, Math.round((window.scrollY / scrollable) * 100));

      for (const threshold of DEPTHS) {
        if (depth >= threshold && !seen.has(threshold)) {
          seen.add(threshold);
          capture('writing_scroll_depth', { slug, title, depth: threshold });
        }
      }
    };

    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [slug, title]);

  return null;
}
