## Context

当前项目为空白 Vite 模板状态，需要从零构建 Hero Section。技术栈已确定：React 19 + TypeScript + Tailwind CSS v4，无额外依赖。

关键约束：
- 部署在 GitHub Pages，base path 为 `/my-website/`
- 首屏加载 < 2 秒
- 所有图片使用 lazy loading
- 支持亮/暗模式切换

## Goals / Non-Goals

**Goals:**
- 实现全屏 Hero Section，视觉冲击力强
- Canvas 粒子效果与 CSS 渐变背景叠加，呈现科技感
- 主题切换功能，记住用户偏好
- 无外部依赖，使用原生 Canvas 实现粒子效果

**Non-Goals:**
- 不引入粒子动画库（如 particles.js、tsparticles）
- 不实现导航栏
- 不实现项目区具体内容
- 不做复杂的入场动画

## Decisions

### 1. 组件结构

```
src/
├── components/
│   ├── Hero/
│   │   ├── Hero.tsx           # 主组件
│   │   ├── HeroBackground.tsx # 渐变 + Canvas 粒子
│   │   └── ThemeToggle.tsx    # 主题切换按钮
│   └── index.ts               # 统一导出
├── hooks/
│   └── useTheme.ts            # 主题状态管理
├── App.tsx                    # 布局入口
└── index.css                  # Tailwind + CSS 变量
```

**理由**: 保持组件职责单一，便于后续维护和测试。

### 2. 主题切换实现

采用 **class 策略**：
- 亮色模式：`<html>` 无 class
- 暗色模式：`<html class="dark">`

```typescript
// useTheme.ts 核心逻辑
const getInitialTheme = (): 'light' | 'dark' => {
  const stored = localStorage.getItem('theme')
  if (stored) return stored as 'light' | 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
```

**备选方案**：使用 CSS 变量 + `data-theme` 属性。放弃原因：Tailwind v4 的 `dark:` 前缀基于 class 策略，更简洁。

### 3. 背景层实现

**层级结构**：
```
┌─────────────────────────────────────┐
│  Canvas 粒子层 (z-0, pointer-none)  │
├─────────────────────────────────────┤
│  CSS 渐变底色 (z-0, absolute)       │
├─────────────────────────────────────┤
│  内容层 (z-10, relative)            │
│  - 名字、职业、介绍                  │
│  - CTA 按钮                         │
│  - 主题切换按钮                      │
└─────────────────────────────────────┘
```

**渐变方案**：
- 亮色：浅蓝 → 浅紫 → 浅青 渐变
- 暗色：深蓝 → 深紫 → 深青 渐变

**粒子方案**：
- 粒子数量：50-80 个
- 粒子颜色：半透明白色/浅色点
- 无连线（简化实现）

### 4. 全屏高度处理

使用 CSS `100dvh` 解决移动端地址栏问题：

```css
.hero {
  height: 100dvh; /* dynamic viewport height */
}
```

**备选方案**：`100vh` + JS 检测。放弃原因：`dvh` 已有良好浏览器支持，更简洁。

### 5. CTA 锚点跳转

创建占位 Projects Section：

```tsx
<section id="projects" className="min-h-screen">
  {/* TODO: 后续实现 */}
</section>
```

CTA 按钮实现：
```tsx
<a href="#projects" className="...">
  查看我的项目
</a>
```

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| Canvas 粒子影响首屏性能 | 粒子数量控制在 50-80 个，使用 `requestAnimationFrame` |
| 用户开启减少动画偏好 | 监听 `prefers-reduced-motion`，禁用粒子动画 |
| 移动端 100dvh 兼容性 | 提供 `100vh` fallback |
| 主题闪烁 (FOUC) | 在 `<head>` 中注入阻塞脚本预先设置 class |
