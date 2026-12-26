import type { APIRoute } from 'astro';
import { SERVICES, NEIGHBORHOODS, BLOG_POSTS, DOMAIN } from '@/lib/constants';

type SitemapPage = {
  url: string;
  priority: string;
  changefreq: string;
  lastmod?: string;
};

function slash(url: string): string {
  return url.endsWith('/') ? url : `${url}/`;
}

export const GET: APIRoute = async () => {
  const baseUrl = DOMAIN;

  // Canonicals use a trailing slash. Do not stamp lastmod with the build date.
  // A fresh build date on every URL makes unchanged pages look newly edited.
  const staticPages: SitemapPage[] = [
    { url: `${baseUrl}/`, priority: '1.0', changefreq: 'weekly' },
    { url: slash(`${baseUrl}/about`), priority: '0.8', changefreq: 'monthly' },
    { url: slash(`${baseUrl}/contact`), priority: '0.9', changefreq: 'monthly' },
    { url: slash(`${baseUrl}/faq`), priority: '0.8', changefreq: 'monthly' },
    { url: slash(`${baseUrl}/press`), priority: '0.5', changefreq: 'monthly' },
    { url: slash(`${baseUrl}/privacy`), priority: '0.3', changefreq: 'yearly' },
    { url: slash(`${baseUrl}/services`), priority: '0.9', changefreq: 'weekly' },
    { url: slash(`${baseUrl}/locations`), priority: '0.9', changefreq: 'weekly' },
    { url: slash(`${baseUrl}/blog`), priority: '0.8', changefreq: 'weekly' },
  ];

  const servicePages: SitemapPage[] = SERVICES.map((service) => ({
    url: slash(`${baseUrl}/services/${service.slug}`),
    priority: '0.8',
    changefreq: 'weekly',
  }));

  const locationPages: SitemapPage[] = NEIGHBORHOODS.map((neighborhood) => ({
    url: slash(`${baseUrl}/locations/${neighborhood.slug}`),
    priority: '0.7',
    changefreq: 'weekly',
  }));

  const blogPages: SitemapPage[] = BLOG_POSTS.map((post) => ({
    url: slash(`${baseUrl}/blog/${post.slug}`),
    priority: '0.6',
    changefreq: 'monthly',
    ...(post.dateISO ? { lastmod: post.dateISO } : {}),
  }));

  const categories = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));
  const categoryPages: SitemapPage[] = categories.map((category) => ({
    url: slash(
      `${baseUrl}/blog/category/${category.toLowerCase().replace(/ /g, '-')}`
    ),
    priority: '0.5',
    changefreq: 'weekly',
  }));

  const combinedPages: SitemapPage[] = [];
  for (const service of SERVICES) {
    for (const neighborhood of NEIGHBORHOODS) {
      combinedPages.push({
        url: slash(`${baseUrl}/${service.slug}-${neighborhood.slug}`),
        priority: '0.6',
        changefreq: 'monthly',
      });
    }
  }

  const allPages = [
    ...staticPages,
    ...servicePages,
    ...locationPages,
    ...blogPages,
    ...categoryPages,
    ...combinedPages,
  ];

  const escapeXml = (str: string) => str.replace(/&/g, '&amp;');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map((page) => {
    const lastmod = page.lastmod ? `\n    <lastmod>${page.lastmod}</lastmod>` : '';
    return `  <url>
    <loc>${escapeXml(page.url)}</loc>${lastmod}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
