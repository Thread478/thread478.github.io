import { getCollection, type CollectionEntry } from 'astro:content';
import type { CollectionKey, Locale } from '../config/site';

export type WritingEntry<C extends CollectionKey = CollectionKey> = {
  collection: C;
  lang: Locale;
  slug: string;
  entry: CollectionEntry<C>;
};

/**
 * 解析 entry.id（例如 "zh/quiet-corner" 或 "en/reading-notes"）为语言与 slug
 */
export function parseEntryId(id: string): { lang: Locale; slug: string } {
  if (id.startsWith('en/')) {
    return { lang: 'en', slug: id.slice(3) };
  }
  if (id.startsWith('zh/')) {
    return { lang: 'zh', slug: id.slice(3) };
  }
  return { lang: 'zh', slug: id };
}

/**
 * 获取指定栏目与语言的已发布内容列表（自动过滤 draft: true 及以 _ 开头的模板文件）
 */
export async function getPublishedEntries<C extends CollectionKey>(
  collectionName: C,
  lang: Locale
): Promise<WritingEntry<C>[]> {
  const rawEntries = await getCollection(collectionName);

  return rawEntries
    .map((entry) => {
      const parsed = parseEntryId(entry.id);
      return {
        collection: collectionName,
        lang: parsed.lang,
        slug: parsed.slug,
        entry,
      };
    })
    .filter((item) => {
      const fileName = item.slug.split('/').pop() || '';
      const isTemplate = fileName.startsWith('_');
      return item.lang === lang && !item.entry.data.draft && !isTemplate;
    })
    .sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());
}

/**
 * 检查同一栏目下是否存在另一语言的同名文章，用于详情页精准双语跳转（不存在时回退至栏目列表页避免 404）
 */
export async function getAlternatePostPath(
  collectionName: CollectionKey,
  currentLang: Locale,
  slug: string
): Promise<string> {
  const targetLang: Locale = currentLang === 'zh' ? 'en' : 'zh';
  const targetEntries = await getPublishedEntries(collectionName, targetLang);
  const hasTranslation = targetEntries.some((item) => item.slug === slug);

  if (targetLang === 'en') {
    return hasTranslation ? `/en/${collectionName}/${slug}/` : `/en/${collectionName}/`;
  }
  return hasTranslation ? `/${collectionName}/${slug}/` : `/${collectionName}/`;
}

/**
 * 格式化日期为极简等宽风格（YYYY-MM-DD 或 MM-DD）
 */
export function formatDate(date: Date, mode: 'full' | 'monthDay' = 'full'): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return mode === 'monthDay' ? `${month}-${day}` : `${year}-${month}-${day}`;
}
