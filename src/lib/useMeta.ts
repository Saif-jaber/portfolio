import { useEffect } from 'react';

type Meta = {
  title: string;
  description: string;
  path?: string;
};

function setTag(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property=')) {
      el.setAttribute('property', selector.split('"')[1]);
    } else if (selector.includes('name=')) {
      el.setAttribute('name', selector.split('"')[1]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function useMeta({ title, description, path }: Meta) {
  useEffect(() => {
    const url = path ? `${window.location.origin}${path}` : window.location.href;
    document.title = title;
    setTag('meta[name="description"]', 'content', description);
    setTag('meta[property="og:title"]', 'content', title);
    setTag('meta[property="og:description"]', 'content', description);
    setTag('meta[property="og:url"]', 'content', url);
    setTag('meta[name="twitter:title"]', 'content', title);
    setTag('meta[name="twitter:description"]', 'content', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (path) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = url;
    } else {
      canonical?.remove();
    }
  }, [title, description, path]);
}
