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
  author: '杜晨曦',
  handle: 'Thread478',
  siteUrl: 'https://thread478.github.io',
  email: 'chenxitu505@gmail.com',
  github: 'https://github.com/Thread478',

  profile: {
    zh: {
      name: '杜晨曦',
      bio1: '只是一名学生，现在在浙江大学读博。我想学一些和数论与代数几何有关的内容。',
      bio2Prefix: '现在比较感兴趣的是算术相交与基本群的表示。在这里陈列一些东西，邮箱：',
      bio2Suffix: '，欢迎任何友善的来信。',
      bio: '只是一名学生，现在在浙江大学读博。我想学一些和数论与代数几何有关的内容。现在比较感兴趣的是算术相交与基本群的表示。',
      education: [
        { period: '2026 – 至今', detail: '浙江大学，数学博士研究生' },
        { period: '2022 – 2026', detail: '东南大学，数学与应用数学学士' },
      ],
    },
    en: {
      name: 'Chenxi Du',
      bio1: 'Just a student, currently pursuing a Ph.D. at Zhejiang University. I hope to learn something about number theory and algebraic geometry.',
      bio2Prefix: 'Currently interested in arithmetic intersection and representations of fundamental groups. Displaying a few things here; email: ',
      bio2Suffix: ' — any friendly messages are welcome.',
      bio: 'Just a student, currently pursuing a Ph.D. at Zhejiang University, interested in number theory, algebraic geometry, arithmetic intersection, and representations of fundamental groups.',
      education: [
        { period: '2026 – Present', detail: 'Ph.D. in Mathematics, Zhejiang University' },
        { period: '2022 – 2026', detail: 'B.Sc. in Mathematics, Southeast University' },
      ],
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
    { label: 'Email', href: 'mailto:chenxitu505@gmail.com' },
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
    home: {
      educationTitle: '教育经历',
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
    home: {
      educationTitle: 'Education',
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
