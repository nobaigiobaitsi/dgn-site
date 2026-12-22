import { company } from '../src/data/company.js';
import { seo } from '../src/data/seo.js';

export const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

export function parseSiteUrl(value) {
  if (!value?.trim()) return null;
  const url = new URL(value.trim());
  if (url.protocol !== 'https:') throw new TypeError('SITE_URL must start with https://');
  return url.origin + url.pathname.replace(/\/*$/, '/');
}

const alternates = (site) => [
  ['el', site + seo.el.path],
  ['en', site + seo.en.path],
  ['x-default', site + seo.el.path],
];

// Canonical, hreflang and social image tags need absolute URLs, so they require the site URL.
export function headTags(language, site) {
  const { path, locale, title, description } = seo[language];
  const other = seo[language === 'el' ? 'en' : 'el'];
  const property = (name, value) => `<meta property="${name}" content="${escapeHtml(value)}">`;
  const business = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: 'DGN Constructions',
    description,
    foundingDate: '1987',
    email: company.email,
    telephone: company.phones,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.street[language],
      postalCode: '15562',
      addressLocality: language === 'el' ? 'Αθήνα' : 'Athens',
      addressCountry: 'GR',
    },
    ...(site && { url: site, logo: site + 'dgn.svg', image: site + 'images/residence.jpg' }),
  };
  return [
    property('og:type', 'website'),
    property('og:site_name', 'DGN Constructions'),
    property('og:title', title),
    property('og:description', description),
    property('og:locale', locale),
    property('og:locale:alternate', other.locale),
    '<meta name="twitter:card" content="summary_large_image">',
    ...(site
      ? [
          `<link rel="canonical" href="${site + path}">`,
          ...alternates(site).map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${href}">`),
          property('og:url', site + path),
          property('og:image', site + 'images/residence.jpg'),
          property('og:image:width', '1672'),
          property('og:image:height', '941'),
        ]
      : []),
    `<script type="application/ld+json">${JSON.stringify(business).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n  ');
}

export function sitemap(site) {
  const links = alternates(site)
    .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
    .join('\n');
  const urls = Object.values(seo)
    .map(({ path }) => `  <url>\n    <loc>${site + path}</loc>\n${links}\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}
