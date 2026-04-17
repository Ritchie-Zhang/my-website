## Why

个人品牌站目前缺少全局导航，用户无法快速在不同区域之间切换。添加固定顶部导航栏可以提供一致的用户体验，让访客能够快速定位到首页、项目、联系方式等核心区域。

## What Changes

- **新增** 固定顶部导航栏组件 (Navbar)
- **新增** 左侧品牌区 (Logo/名字)
- **新增** 右侧导航链接 (首页、项目、联系我)
- **新增** 平滑滚动效果
- **新增** 滚动时的背景模糊效果
- **新增** 联系我 Section 占位容器
- **修改** Hero Section 顶部内边距 (避免被固定导航遮挡)

## Capabilities

### New Capabilities

- `navigation`: 固定顶部导航栏，包含品牌标识、导航链接、平滑滚动、背景模糊效果

### Modified Capabilities

- `hero-section`: 需要调整顶部内边距，避免被固定导航栏遮挡内容

## Impact

### 代码影响
- 新增 `src/components/Navbar/` 组件
- 修改 `src/App.tsx` 添加 Navbar 组件
- 修改 `src/components/Hero/Hero.tsx` 添加顶部内边距
- 新增 `src/components/Contact/` 占位组件

### 依赖影响
- 无新增外部依赖

### 用户体验影响
- 页面顶部始终可见导航栏
- 滚动时导航栏背景模糊，提升可读性
- 点击导航链接平滑滚动到对应区域

## Out of Scope

以下功能**严禁在本变更中开发**：

- 搜索功能
- 多级下拉菜单
- 用户登录和注册
- 移动端汉堡菜单 (响应式适配)
