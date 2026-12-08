import { useEffect } from 'react';
import { getRouteMeta, SITE_BASE_URL } from '../seo/routesMeta';

interface PageHeadProps {
  routePath: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function PageHead({ routePath }: PageHeadProps) {
  useEffect(() => {
    const meta = getRouteMeta(routePath);
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', 'noindex, nofollow');
    upsertMeta('property', 'og:title', meta.ogTitle);
    upsertMeta('property', 'og:description', meta.ogDescription);
    upsertMeta('property', 'og:url', `${SITE_BASE_URL}${meta.path}`);
    upsertMeta('property', 'og:image', `${SITE_BASE_URL}/og-image.jpg`);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:image', `${SITE_BASE_URL}/og-image.jpg`);
    upsertMeta('name', 'twitter:title', meta.ogTitle);
    upsertMeta('name', 'twitter:description', meta.ogDescription);
  }, [routePath]);

  return null;
}
