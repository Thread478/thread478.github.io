import type { APIContext } from 'astro';
import { buildRssXml } from '../../utils/rss';

export async function GET(context: APIContext) {
  const xml = await buildRssXml('en', context.site);
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
