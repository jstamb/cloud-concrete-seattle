import type { APIRoute } from 'astro';
import { SERVICES, NEIGHBORHOODS, BLOG_POSTS, DOMAIN } from '@/lib/constants';
import { blogDateToIso } from '@/lib/dates';

export const GET: APIRoute = async () => {
  const baseUrl = DOMAIN;
  const slash = (url: string) => (url.endsWith('/') ? url : `${url}/`);
  const categorySlug = (category: string) => category.toLowerCase().replace(/ /g, '-');

  type Page = { url: string; priority: string; changefreq: string; lastmod?: string };

  const staticPages: Page[] = [
    { url: baseUrl, priority: '1.0', changefreq: 'weekly' },
    { url: `${baseUrl}/about`, priority: '0.8', changefreq: 'monthly' },
    { url: `${baseUrl}/contact`, priority: '0.9', changefreq: 'monthly' },
    { url: `${baseUrl}/faq`, priority: '0.8', changefreq: 'monthly' },
    { url: `${baseUrl}/press`, priority: '0.5', changefreq: 'monthly' },
    { url: `${baseUrl}/privacy`, priority: '0.3', changefreq: 'yearly' },
    { url: `${baseUrl}/services`, priority: '0.9', changefreq: 'weekly' },
    { url: `${baseUrl}/locations`, priority: '0.9', changefreq: 'weekly' },
    { url: `${baseUrl}/blog`, priority: '0.8', changefreq: 'weekly' },
  ];

  const servicePages: Page[] = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  }));

  const locationPages: Page[] = NEIGHBORHOODS.map((neighborhood) => ({
    url: `${baseUrl}/locations/${neighborhood.slug}`,
    priority: '0.7',
    changefreq: 'weekly',
  }));

  const blogPages: Page[] = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
    lastmod: blogDateToIso(post.date) || undefined,
  }));

  const categories = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));
  const categoryPages: Page[] = categories.map((category) => ({
    url: `${baseUrl}/blog/category/${categorySlug(category)}`,
    priority: '0.5',
    changefreq: 'weekly',
  }));

  const combinedPages: Page[] = [];
  for (const service of SERVICES) {
    for (const neighborhood of NEIGHBORHOODS) {
      combinedPages.push({
        url: `${baseUrl}/${service.slug}-${neighborhood.slug}`,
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

  const blocks = allPages.map((page) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(slash(page.url))}</loc>`,
    ];
    if (page.lastmod) lines.push(`    <lastmod>${page.lastmod}</lastmod>`);
    lines.push(`    <changefreq>${page.changefreq}</changefreq>`);
    lines.push(`    <priority>${page.priority}</priority>`);
    lines.push('  </url>');
    return lines.join('\n');
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${blocks.join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
