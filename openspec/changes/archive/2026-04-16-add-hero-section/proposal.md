## Why

个人品牌站需要一个视觉冲击力强的首屏区域，作为用户进入网站的第一印象。Hero Section 将展示个人身份信息（名字、职业、简介），并提供明确的行动引导，同时通过科技感渐变背景和粒子效果体现技术背景与设计品味。

## What Changes

- **新增** Hero Section 组件，占据全屏高度
- **新增** 个人信息展示区（名字、职业、一句话介绍）
- **新增** CTA 按钮，锚点跳转至项目区
- **新增** 背景层：CSS 渐变底色 + Canvas 粒子叠加
- **新增** 主题切换功能，支持明亮/暗黑模式
- **新增** Projects Section 占位容器（确保锚点有效）

## Capabilities

### New Capabilities

- `hero-section`: 全屏 Hero 区域，包含个人信息展示、CTA 按钮、渐变粒子背景
- `theme-toggle`: 主题切换功能，支持明亮/暗黑模式，持久化用户偏好

### Modified Capabilities

无（项目为新项目，无现有能力需修改）

## Impact

### 代码影响
- `src/App.tsx`: 重构为包含 Hero Section 和 Projects 占位的布局
- 新增 `src/components/` 目录结构

### 依赖影响
- 无新增外部依赖（粒子效果使用原生 Canvas 实现）

### 性能影响
- Canvas 粒子需注意性能，粒子数量控制在合理范围
- 首屏渲染需确保 < 2 秒

## Out of Scope

以下功能**严禁在本变更中开发**：

- 动画效果（除背景渐变和粒子外的其他动画）
- 导航栏组件
- 后端 API
- 项目区的具体内容实现
- 响应式布局的深度优化（移动端适配仅做基础处理）
