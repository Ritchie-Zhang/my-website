## Phase 1: 基础设施搭建

- [x] 1.1 创建 `src/components/` 目录结构
- [x] 1.2 创建 `src/hooks/` 目录结构
- [x] 1.3 配置 Tailwind CSS 暗色模式 (class 策略)
- [x] 1.4 添加 CSS 渐变变量定义 (亮色/暗色两套)

## Phase 2: 主题切换功能

- [x] 2.1 实现 `useTheme` hook (读取/设置/持久化主题)
- [x] 2.2 实现 `ThemeToggle` 组件 (按钮 + 图标 + aria-label)
- [x] 2.3 在 `index.html` 添加主题初始化脚本 (防止 FOUC)

## Phase 3: Hero Section 核心结构

- [x] 3.1 实现 `HeroBackground` 组件 (CSS 渐变层)
- [x] 3.2 实现 `Hero` 组件框架 (全屏布局 + 内容区)
- [x] 3.3 添加个人信息展示 (名字/职业/介绍)
- [x] 3.4 实现 CTA 按钮 (样式 + 锚点链接)

## Phase 4: Canvas 粒子效果

- [x] 4.1 创建 Canvas 元素和基础绑定逻辑
- [x] 4.2 实现粒子生成和随机位置/速度
- [x] 4.3 实现 `requestAnimationFrame` 动画循环
- [x] 4.4 添加 `prefers-reduced-motion` 支持

## Phase 5: 集成与收尾

- [x] 5.1 创建 Projects Section 占位容器
- [x] 5.2 更新 `App.tsx` 整合所有组件
- [x] 5.3 清理原有 Vite 模板代码
- [x] 5.4 验证无障碍访问 (键盘导航/屏幕阅读器)
