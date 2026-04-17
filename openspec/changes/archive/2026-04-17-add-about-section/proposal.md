## Why

个人品牌站需要"关于我"区域，让访客了解站主的背景、经历和职业身份，增强个人品牌形象和信任感。

## What Changes

- **新增** About Section 组件
- **新增** 左侧照片展示区
- **新增** 右侧个人简介区 (3段文字)
- **新增** 品牌标签展示 (光谷信息)
- **修改** 导航栏添加"关于我"链接

## Capabilities

### New Capabilities

- `about-section`: 关于我区域，包含照片、简介、品牌标签

### Modified Capabilities

- `navigation`: 添加"关于我"导航链接

## Impact

### 代码影响
- 新增 `src/components/About/About.tsx`
- 修改 `src/components/Navbar/Navbar.tsx` 添加导航链接
- 新增照片资源

### 依赖影响
- 无新增外部依赖

## Out of Scope

以下功能**严禁在本变更中开发**：

- 联系我表单
- 社交媒体链接
- 简历下载功能
