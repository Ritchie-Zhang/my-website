## Context

当前网站已有 Hero Section 和 Projects 占位区，但缺少全局导航。用户需要能够快速在不同区域之间切换。技术栈为 React 19 + TypeScript + Tailwind CSS v4，无额外依赖。

关键约束：
- 导航栏需与现有主题切换功能兼容
- 固定导航栏不能遮挡页面内容
- 背景模糊效果需要考虑性能

## Goals / Non-Goals

**Goals:**
- 实现固定顶部导航栏，始终可见
- 左侧品牌区显示 Logo 或名字
- 右侧导航链接支持平滑滚动
- 滚动时导航栏背景模糊
- 与现有主题切换功能集成

**Non-Goals:**
- 不实现搜索功能
- 不实现多级下拉菜单
- 不实现用户登录注册
- 不实现移动端汉堡菜单

## Decisions

### 1. 组件结构

```
src/
├── components/
│   ├── Navbar/
│   │   └── Navbar.tsx        # 导航栏主组件
│   └── Contact/
│       └── Contact.tsx       # 联系我占位区
└── App.tsx                   # 添加 Navbar
```

**理由**: 保持与现有组件结构一致，导航栏作为独立组件便于复用。

### 2. 固定定位与内容偏移

使用 `fixed top-0` 固定导航栏，通过给 Hero 添加 `pt-16` (64px) 偏移内容：

```tsx
// Navbar 高度: h-16 (64px)
<nav className="fixed top-0 w-full h-16 ...">

// Hero 添加顶部内边距
<section className="pt-16 ...">
```

**备选方案**: 使用 CSS `scroll-padding-top`。放弃原因：需要为每个 section 设置，不够灵活。

### 3. 背景模糊效果

使用 Tailwind 的 `backdrop-blur-md` 实现背景模糊：

```tsx
<nav className="fixed top-0 backdrop-blur-md bg-white/70 dark:bg-slate-900/70">
```

**触发方式**: 始终启用模糊效果，无需监听滚动事件。

### 4. 平滑滚动

使用 CSS `scroll-behavior: smooth` 配合锚点链接：

```tsx
<a href="#hero">首页</a>
<a href="#projects">项目</a>
<a href="#contact">联系我</a>
```

```css
html {
  scroll-behavior: smooth;
}
```

### 5. 导航链接与 Section ID 映射

| 导航文本 | Section ID |
|----------|------------|
| 首页 | `#hero` |
| 项目 | `#projects` |
| 联系我 | `#contact` (新建) |

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| 固定导航遮挡内容 | Hero 添加 pt-16，确保内容不被遮挡 |
| 背景模糊影响性能 | 使用 `backdrop-blur-md`，已优化 |
| 平滑滚动兼容性 | 现代浏览器广泛支持，无需 polyfill |
| 导航栏主题切换 | 复用 ThemeToggle 组件，移至导航栏内 |
