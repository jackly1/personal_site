import posthog from 'posthog-js';
import type { GalleryImage } from '@/data/images';

type AnalyticsValue = string | number | boolean | null;

export function capture(
  event: string,
  properties?: Record<string, AnalyticsValue>
) {
  if (typeof window === 'undefined') return;
  posthog.capture(event, properties);
}

export function galleryItemLabel(image: Pick<GalleryImage, 'title' | 'alt' | 'type' | 'src'>) {
  const name = image.title?.trim() || image.alt?.trim() || image.src;
  return `Gallery ${image.type}: ${name}`;
}

export function outboundDestination(href: string) {
  if (href.startsWith('mailto:')) return 'email';
  try {
    return new URL(href, window.location.origin).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
}

export function isOutboundHref(href: string) {
  if (href.startsWith('mailto:')) return true;
  try {
    const url = new URL(href, window.location.origin);
    return url.origin !== window.location.origin;
  } catch {
    return false;
  }
}
