export interface Project {
  id: string
  name: string
  description: string
  image: string
  tags?: string[]
  link?: string
}

export const projects: Project[] = [
  {
    id: 'project-1',
    name: '个人品牌站',
    description: '使用 React + TypeScript + Tailwind CSS 构建的个人作品展示网站，支持亮暗模式切换和粒子动画背景。',
    image: '/projects/portfolio.png',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    link: '#',
  },
  {
    id: 'project-2',
    name: '任务管理系统',
    description: '基于 React 的任务管理应用，支持任务创建、编辑、删除和状态管理，使用 LocalStorage 持久化数据。',
    image: '/projects/task-manager.png',
    tags: ['React', 'Redux', 'CSS Modules'],
    link: '#',
  },
  {
    id: 'project-3',
    name: '天气预报应用',
    description: '集成第三方天气 API 的天气应用，支持城市搜索、七天预报和动态天气图标展示。',
    image: '/projects/weather-app.png',
    tags: ['React', 'API', 'Chart.js'],
    link: '#',
  },
  {
    id: 'project-4',
    name: '博客平台',
    description: '支持 Markdown 编辑的博客平台，包含文章发布、分类管理、评论系统和用户认证功能。',
    image: '/projects/blog-platform.png',
    tags: ['Next.js', 'MongoDB', 'Prisma'],
    link: '#',
  },
]
