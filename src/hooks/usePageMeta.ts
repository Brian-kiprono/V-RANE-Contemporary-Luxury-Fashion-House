import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  structuredData?: Record<string, unknown>;
}

export function usePageMeta({ title, description, structuredData }: PageMetaOptions): void {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, content: string, attrName: 'name' | 'property', attrVal: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description, 'name', 'description');
    setMeta('meta[property="og:title"]', title, 'property', 'og:title');
    setMeta('meta[property="og:description"]', description, 'property', 'og:description');
    setMeta('meta[name="twitter:title"]', title, 'name', 'twitter:title');
    setMeta('meta[name="twitter:description"]', description, 'name', 'twitter:description');

    const canonicalHref = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;

    const existingDynamicLd = document.getElementById('verane-dynamic-jsonld');
    if (existingDynamicLd) {
      existingDynamicLd.remove();
    }
    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'verane-dynamic-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const ld = document.getElementById('verane-dynamic-jsonld');
      if (ld) ld.remove();
    };
  }, [title, description, structuredData]);
}
