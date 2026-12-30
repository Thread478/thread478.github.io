export type Locale = 'zh' | 'en';
export type CollectionKey = 'notes' | 'articles' | 'essays';

export interface ResearchPaper {
  title: string;
  meta?: string;
  pdf?: string;
  arxiv?: string;
  url?: string;
}

export const siteConfig = {
  author: 'Thread478',
  siteUrl: 'https://thread478.github.io',
  email: 'your-email@example.com',
  github: 'https://github.com/Thread478',

  profile: {
    zh: {
      name: 'Thread478',
      bio: '只是一名学生，我想学数论或者代数几何（之类的），这里陈列一些东西。',
    },
    en: {
      name: 'Thread478',
      bio: 'Just a student hoping to learn number theory or algebraic geometry (or things like that), displaying a few things here.',
    },
  },

  /**
   * 文章列表 —— 以后有文章、预印本或 PDF 时，可在此数组直接添加对象展示在主页面：
   * {
   *   title: 'Title of the article',
   *   meta: '2027',
   *   arxiv: 'https://arxiv.org/abs/xxxx.xxxxx',
   *   pdf: '/papers/example.pdf',
   * }
   */
  papers: [] as ResearchPaper[],

  socials: [
    { label: 'GitHub', href: 'https://github.com/Thread478' },
    { label: 'Email', href: 'mailto:your-email@example.com' },
  ],
};

export const ui = {
  zh: {
    nav: {
      home: '主页',
      notes: '笔记',
      articles: '文章',
      essays: '散文',
      about: '关于',
    },
    portals: {
      notes: {
        title: '笔记',
      },
      essays: {
        title: '散文',
      },
    },
    papers: {
      title: '文章',
      empty: '什么也没有。',
    },
    sections: {
      notes: {
        title: '笔记',
        empty: '什么也没有。',
      },
      articles: {
        title: '文章',
        empty: '什么也没有。',
      },
      essays: {
        title: '散文',
        empty: '什么也没有。',
      },
    },
    toc: {
      onThisPage: '本页目录',
      sectionEntries: '本栏目录',
      sectionsNav: '页面跳转',
      backHome: '返回主页',
      backList: '返回列表',
    },
    common: {
      updatedAt: '修订于',
      switchLangTitle: 'Switch to English',
      toggleThemeTitle: '切换深浅色模式',
      notFoundDesc: '页面不存在或已移动。',
      backHome: '返回主页',
    },
  },
  en: {
    nav: {
      home: 'Home',
      notes: 'Notes',
      articles: 'Articles',
      essays: 'Essays',
      about: 'About',
    },
    portals: {
      notes: {
        title: 'Notes',
      },
      essays: {
        title: 'Essays',
      },
    },
    papers: {
      title: 'Articles',
      empty: 'Nothing here.',
    },
    sections: {
      notes: {
        title: 'Notes',
        empty: 'Nothing here.',
      },
      articles: {
        title: 'Articles',
        empty: 'Nothing here.',
      },
      essays: {
        title: 'Essays',
        empty: 'Nothing here.',
      },
    },
    toc: {
      onThisPage: 'On this page',
      sectionEntries: 'In this section',
      sectionsNav: 'Navigate',
      backHome: 'Home',
      backList: 'Back to list',
    },
    common: {
      updatedAt: 'Revised',
      switchLangTitle: '切换至中文',
      toggleThemeTitle: 'Toggle light / dark theme',
      notFoundDesc: 'Page not found.',
      backHome: 'Back to Home',
    },
  },
} as const;
