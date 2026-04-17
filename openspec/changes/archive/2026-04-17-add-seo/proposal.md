## Why

个人品牌站需要 SEO 优化以提高搜索引擎可见性，让潜在雇主和合作伙伴更容易找到。基础 SEO 包括元标签设置、语义化 HTML 和爬虫索引配置。

## What Changes

- **新增** HTML meta tags (title, description, keywords)
- **新增** Open Graph 标签 (社交分享优化)
- **新增** robots.txt 文件
- **审查** 语义化 HTML 结构

## Capabilities

### New Capabilities

- `seo-optimization`: SEO 基础优化，包含 meta tags、robots.txt

### Modified Capabilities

无（仅修改 index.html 和添加静态文件）

## Impact

### 代码影响
- 修改 `index.html` 添加 meta 标签
- 新增 `public/robots.txt`

### 依赖影响
- 无新增外部依赖

## Out of Scope

以下功能**严禁在本变更中开发**：

- sitemap.xml 生成
- 结构化数据 (JSON-LD)
- Google Analytics 集成
- 性能优化 (图片压缩、CDN 等)
