// Shared JSON-LD for guide pages: Article + BreadcrumbList from frontmatter.
const SITE = 'https://dogtur.com';
const day = (d) => d.toISOString().slice(0, 10);

/** True when the markdown body or the picks hold an Amazon link. */
export const hasAmazonLinks = (entry) =>
  /https?:\/\/(?:www\.)?(?:amazon\.com|amzn\.to)\//.test(entry.body ?? '') || entry.data.picks.length > 0;

export function articleJsonLd(d) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: d.title,
    description: d.description,
    ...(d.hero && { image: `${SITE}${d.hero}` }),
    author: { '@type': 'Organization', name: 'Dogtur Editorial Team', url: `${SITE}/about/` },
    publisher: {
      '@type': 'Organization',
      name: 'Dogtur',
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/favicon.svg` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}/${d.sectionSlug}/${d.slug}/` },
    inLanguage: 'en',
    ...(d.published && { datePublished: day(d.published) }),
    ...(d.updated && { dateModified: day(d.updated) }),
  };
}

/** trail: [name, path?][] after Home; the current page has no path. */
export function breadcrumbJsonLd(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      ...(path && { item: `${SITE}${path}` }),
    })),
  };
}
