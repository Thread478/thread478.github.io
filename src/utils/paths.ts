import type { Locale } from '../config/site';

/**
 * 自动拼接 Astro 的 BASE_URL（兼容 username.github.io 根目录与 /repo-name 子目录两种 GitHub Pages 模式）
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}` || '/';
}

/**
 * 根据语言生成本地化路径：默认语言 zh 不带前缀，en 带 /en 前缀
 */
export function localePath(lang: Locale, path: string = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') {
    const enPath = clean === '/' ? '/en/' : `/en${clean}`;
    return withBase(enPath);
  }
  return withBase(clean);
}

/**
 * 计算当前页面切换到另一语言时的目标路径（若传入显式 alternateHref 则优先使用）
 */
export function getSwitchLocaleHref(
  currentLang: Locale,
  currentPathname: string,
  explicitAlternatePath?: string
): string {
  if (explicitAlternatePath) {
    return withBase(explicitAlternatePath);
  }

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let relativePath = currentPathname;
  if (base && relativePath.startsWith(base)) {
    relativePath = relativePath.slice(base.length) || '/';
  }
  if (!relativePath.startsWith('/')) {
    relativePath = `/${relativePath}`;
  }

  if (currentLang === 'zh') {
    const target = relativePath === '/' ? '/en/' : `/en${relativePath}`;
    return withBase(target);
  }

  // en -> zh
  const stripped = relativePath.replace(/^\/en(?=\/|$)/, '') || '/';
  return withBase(stripped);
}
