import { siteConfig, type CollectionKey, type Locale } from '../config/site';
import { getPublishedEntries, type WritingEntry } from './content';
import { localePath } from './paths';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toAbsoluteUrl(origin: string, relativePath: string): string {
  return new URL(relativePath, origin).toString();
}

export async function buildRssXml(
  lang: Locale,
  site: URL | undefined
): Promise<string> {
  const origin = site ? site.toString() : siteConfig.siteUrl;
  const collections: CollectionKey[] = ['notes', 'articles', 'essays'];
  const groups = await Promise.all(
    collections.map((collection) => getPublishedEntries(collection, lang))
  );

  const items: WritingEntry[] = groups
    .flat()
    .sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());

  const profile = siteConfig.profile[lang];
  const channelLink = toAbsoluteUrl(origin, localePath(lang, '/'));
  const feedLink = toAbsoluteUrl(origin, localePath(lang, '/rss.xml'));
  const rssLang = lang === 'zh' ? 'zh-CN' : 'en';

  const itemsXml = items
    .map((item) => {
      const link = toAbsoluteUrl(
        origin,
        localePath(lang, `/${item.collection}/${item.slug}/`)
      );
      const description = item.entry.data.description || item.entry.data.title;
      return [
        '    <item>',
        `      <title>${escapeXml(item.entry.data.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${item.entry.data.date.toUTCString()}</pubDate>`,
        `      <description>${escapeXml(description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(profile.name)}</title>`,
    `    <link>${escapeXml(channelLink)}</link>`,
    `    <description>${escapeXml(profile.bio)}</description>`,
    `    <language>${rssLang}</language>`,
    `    <atom:link href="${escapeXml(feedLink)}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
