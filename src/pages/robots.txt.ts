import type { APIRoute } from 'astro';
import { DOMAIN } from '@/lib/constants';

export const GET: APIRoute = async () => {
  const robotsTxt = `# robots.txt - Cloud Concrete of Seattle
# Last updated by SEO Autopilot: 2026-06-28

# AI crawlers use this group too. A separate Allow-only group would
# ignore the blocks below.
User-agent: *
Allow: /
Disallow: /thank-you
Disallow: /api/
Disallow: /*?*

Sitemap: ${DOMAIN}/sitemap.xml
`;

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400'
    }
  });
};
