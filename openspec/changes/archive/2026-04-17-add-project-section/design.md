## Context

当前项目已有 Hero Section 和导航栏，Projects 区域目前是占位状态。需要实现真正的项目展示功能，展示至少 4 个项目作品。

关键约束：
- 所有图片使用 lazy loading
- 首屏加载 < 2 秒
- 支持亮/暗模式
- 保持科技感设计风格

## Goals / Non-Goals

**Goals:**
- 实现卡片式项目展示布局
- 每个卡片展示：截图、名称、简介
- 鼠标悬浮时有微特效
- 响应式布局，适配不同屏幕
- 至少展示 4 个项目

**Non-Goals:**
- 不实现项目详情页
- 不实现项目搜索功能
- 不实现项目分类筛选
- 不实现后端 API

## Decisions

### 1. 组件结构

```
src/
├── components/
│   └── Projects/
│       ├── Projects.tsx       # 主组件
│       └── ProjectCard.tsx    # 单个卡片组件
├── data/
│   └── projects.ts            # 项目数据配置
└── assets/
    └── projects/              # 项目截图目录
```

**理由**: 分离数据和展示，便于后续维护和扩展。

### 2. 项目数据结构

```typescript
interface Project {
  id: string
  name: string
  description: string
  image: string
  tags?: string[]
  link?: string
}
```

### 3. 卡片布局

使用 CSS Grid 实现响应式布局：

```
┌─────────────────────────────────────────────────────────────┐
│                    Projects Section                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────┐│
│  │   Card 1    │  │   Card 2    │  │   Card 3    │  │Card4││
│  │  [截图]     │  │  [截图]     │  │  [截图]     │  │[截图]││
│  │  名称       │  │  名称       │  │  名称       │  │名称 ││
│  │  简介       │  │  简介       │  │  简介       │  │简介 ││
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────┘│
│                                                             │
│  移动端: 1列  平板: 2列  桌面: 4列                           │
└─────────────────────────────────────────────────────────────┘
```

Tailwind 实现：
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
```

### 4. 悬浮特效

使用 Tailwind 的 `hover:` 和 `transition` 实现：

```tsx
<div className="... hover:scale-105 hover:shadow-xl transition-all duration-300">
```

效果：
- 轻微放大 (scale-105)
- 阴影增强 (shadow-xl)
- 平滑过渡 (duration-300)

### 5. 图片处理

- 使用 `loading="lazy"` 实现懒加载
- 使用 placeholder 或骨架屏避免布局抖动
- 图片使用 WebP 格式优化体积

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| 图片影响首屏性能 | lazy loading + 图片压缩 |
| 布局抖动 | 设置固定宽高比 |
| 暗色模式下图片不清晰 | 使用半透明遮罩或调整对比度 |
