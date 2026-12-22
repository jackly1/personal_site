'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { capture, isOutboundHref, outboundDestination } from '@/lib/analytics';

export default function PostHogListeners() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !isOutboundHref(href)) return;

      capture('outbound_link_clicked', {
        href,
        destination: outboundDestination(href),
        location: pathname,
        label:
          anchor.getAttribute('data-attr') ||
          anchor.getAttribute('aria-label') ||
          anchor.textContent?.trim() ||
          href,
      });
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [pathname]);

  return null;
}
