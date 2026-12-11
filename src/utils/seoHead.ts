export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string;
  ogImage?: string;
  schemaId?: string;
  schema?: Record<string, unknown>;
  breadcrumbs?: Array<{ name: string; path: string }>;
}

const SITE_ORIGIN = 'https://www.kdcreations.in';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/kd-logo.jpg`;

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Updates document metadata, canonical URL, Open Graph tags, and optional Schema.org JSON-LD
 * whenever a user or crawler navigates between SPA routes.
 */
export function applyPageSeo(config: PageSeoConfig): () => void {
  const cleanPath = config.canonicalPath.startsWith('/')
    ? config.canonicalPath
    : `/${config.canonicalPath}`;
  const fullUrl = cleanPath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${cleanPath}`;
  const ogImage = config.ogImage
    ? (config.ogImage.startsWith('http') ? config.ogImage : `${SITE_ORIGIN}/${config.ogImage.replace(/^\/+/, '')}`)
    : DEFAULT_OG_IMAGE;

  document.title = config.title;
  setMetaTag('name', 'title', config.title);
  setMetaTag('name', 'description', config.description);
  if (config.keywords) {
    setMetaTag('name', 'keywords', config.keywords);
  }

  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', fullUrl);

  setMetaTag('property', 'og:title', config.title);
  setMetaTag('property', 'og:description', config.description);
  setMetaTag('property', 'og:url', fullUrl);
  setMetaTag('property', 'og:image', ogImage);

  setMetaTag('property', 'twitter:title', config.title);
  setMetaTag('property', 'twitter:description', config.description);
  setMetaTag('property', 'twitter:url', fullUrl);
  setMetaTag('property', 'twitter:image', ogImage);

  const injectedIds: string[] = [];

  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    const bcId = 'dynamic-breadcrumb-schema';
    const existingBc = document.getElementById(bcId);
    if (existingBc) existingBc.remove();

    const bcScript = document.createElement('script');
    bcScript.type = 'application/ld+json';
    bcScript.id = bcId;
    bcScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: config.breadcrumbs.map((bc, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: bc.name,
        item: bc.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${bc.path.startsWith('/') ? bc.path : `/${bc.path}`}`
      }))
    });
    document.head.appendChild(bcScript);
    injectedIds.push(bcId);
  }

  if (config.schema) {
    const sId = config.schemaId || 'dynamic-page-schema';
    const existingSchema = document.getElementById(sId);
    if (existingSchema) existingSchema.remove();

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = sId;
    script.text = JSON.stringify(config.schema);
    document.head.appendChild(script);
    injectedIds.push(sId);
  }

  return () => {
    injectedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
  };
}
