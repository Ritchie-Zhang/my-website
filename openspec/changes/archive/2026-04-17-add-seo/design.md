## Context

当前网站缺少 SEO 基础配置，搜索引擎无法有效索引页面内容。需要添加 meta 标签和 robots.txt 以提高可发现性。

关键约束：
- 部署在 GitHub Pages，base path 为 /my-website/
- 静态站点，无服务端渲染

## Goals / Non-Goals

**Goals:**
- 设置页面 title 和 description
- 添加 Open Graph 标签
- 允许搜索引擎索引
- 审查语义化 HTML

**Non-Goals:**
- 不实现 sitemap.xml
- 不实现结构化数据
- 不集成 Google Analytics

## Decisions

### 1. Meta Tags 结构

```html
<!-- 基础 SEO -->
<title>Ritchie - 全栈开发者 | 个人品牌站</title>
<meta name="description" content="Ritchie 的个人品牌站，展示项目作品和技术能力">
<meta name="keywords" content="全栈开发者, React, TypeScript, Ritchie">
<meta name="author" content="Ritchie">

<!-- Open Graph -->
<meta property="og:title" content="Ritchie - 全栈开发者">
<meta property="og:description" content="个人品牌站，展示项目作品">
<meta property="og:type" content="website">
<meta property="og:url" content="https://username.github.io/my-website/">
```

### 2. robots.txt 内容

```
User-agent: *
Allow: /

Sitemap: https://username.github.io/my-website/sitemap.xml
```

### 3. 语义化 HTML 审查清单

| 元素 | 当前状态 | 需要调整 |
|------|----------|----------|
| `<header>` | 无 | 可选 |
| `<nav>` | ✅ 已有 role="navigation" | 无 |
| `<main>` | ✅ 已有 | 无 |
| `<section>` | ✅ 已有 | 无 |
| `<article>` | ✅ ProjectCard 使用 | 无 |
| `<footer>` | 无 | 可选 |

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| GitHub Pages base path | 所有 URL 使用正确路径 |
