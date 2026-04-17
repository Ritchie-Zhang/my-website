## Why

个人品牌站需要展示项目作品，让访客能够直观了解开发者的技术能力和项目经验。项目展示区作为核心内容区域，将展示代表性项目，提升个人品牌形象。

## What Changes

- **新增** 项目展示区 (Projects Section)，替换现有占位区
- **新增** 卡片式布局，每个卡片包含：项目截图、名称、简介
- **新增** 鼠标悬浮微特效 (hover 效果)
- **新增** 项目数据结构定义 (Project interface)
- **修改** Projects 组件，从占位变为实际项目展示

## Capabilities

### New Capabilities

- `project-showcase`: 项目展示区，包含卡片布局、项目信息展示、悬浮特效

### Modified Capabilities

- `hero-section`: 无需修改 (CTA 按钮锚点已是 `#projects`)

## Impact

### 代码影响
- 重写 `src/components/Projects/Projects.tsx`
- 新增项目数据/配置文件

### 依赖影响
- 无新增外部依赖

### 用户体验影响
- 访客可以浏览项目作品
- 卡片式布局提供清晰的视觉层次
- 悬浮特效提升交互体验

## Out of Scope

以下功能**严禁在本变更中开发**：

- 项目详情页
- 项目搜索功能
- 项目分类筛选
- 项目的后端 API
- 项目数据的 CMS 管理
