import type { APIRoute } from 'astro';
import { DOMAIN } from '@/lib/constants';

const RULES = `Allow: /
Disallow: /thank-you
Disallow: /thank-you/
Disallow: /api/
Disallow: /*?*`;

// A named user-agent group does not inherit the * group.
// Repeat the same disallows so AI crawlers cannot index /thank-you.
const BOTS = [
  '*',
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'cohere-ai',
];

export const GET: APIRoute = async () => {
  const groups = BOTS.map((bot) => `User-agent: ${bot}\n${RULES}`).join('\n\n');
  const robotsTxt = `# robots.txt - Cloud Concrete of Seattle
# Last updated: 2026-12-26
# AI crawlers may read the same public URLs as other bots.

${groups}

Sitemap: ${DOMAIN}/sitemap.xml
`;

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
