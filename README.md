# Thread478 — Pure Mathematics Notes

基于 **Astro 5 + KaTeX** 的基础数学个人主页架构，支持编译期静态 $\LaTeX$ 公式渲染、中英双语路由联动与无闪烁深浅色模式切换。

## 目录结构

```text
src/
├── config/site.ts          # 个人名称、研究方向标签、链接与界面文本
├── content/
│   ├── about/              # 关于页（zh.md / en.md）
│   ├── notes/              # 数学笔记（zh/*.md / en/*.md）
│   ├── articles/           # 专题文章（zh/*.md / en/*.md）
│   └── essays/             # 心得随笔（zh/*.md / en/*.md）
├── components/             # 导航、双语切换、主题控制与目录表格组件
├── layouts/                # 页面骨架与阅读布局
└── styles/global.css       # 学术排版、定理框与深浅色变量
```

## 数学公式与定理写法

在任意 `.md` 文件中可直接使用标准 $\LaTeX$ 语法：

- 行内公式：`$f: A \to B$`、`$\operatorname{Hom}_R(M, N)$`
- 独立公式块：
  ```markdown
  $$
  0 \longrightarrow A \longrightarrow B \longrightarrow C \longrightarrow 0
  $$
  ```
- 定义 / 定理 / 命题高亮块（使用 Markdown 引用 `>`）：
  ```markdown
  > **定理 1.1.** 设 $X$ 为紧致 Hausdorff 空间，则……
  ```
- 草稿隐藏：在文章头部设置 `draft: true`（或文件名以 `_` 开头）即不会发布显示。

## 本地预览与构建

```powershell
.\dev.bat
# 或：
npm.cmd run dev
npm.cmd run build
```

## 部署至 GitHub Pages

1. 将仓库文件（排除 `node_modules/` 与 `dist/`，`.gitignore` 已默认配置）推送或上传至 GitHub 仓库（确保包含 `.github/workflows/deploy.yml`）。
2. 在 GitHub 仓库 **Settings → Pages → Source** 中选择 **`GitHub Actions`** 即可自动构建上线。
