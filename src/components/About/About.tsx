export function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-20 px-4"
      style={{ backgroundColor: 'var(--gradient-end)' }}
      aria-labelledby="about-title"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2
            id="about-title"
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            关于我
          </h2>
        </div>

        {/* Main content - photo + intro */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center mb-12">
          {/* Photo - left side */}
          <div className="md:w-1/3 flex justify-center">
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-2xl border-4 border-white/20 dark:border-slate-700/50">
              <img
                src="/about/photo.jpg"
                alt="Ritchie 的照片"
                loading="lazy"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Ccircle cx="100" cy="100" r="100" fill="%2364748b"/%3E%3Ctext fill="%23fff" font-family="sans-serif" font-size="48" x="50%25" y="55%25" text-anchor="middle"%3ER%3C/text%3E%3C/svg%3E'
                }}
              />
            </div>
          </div>

          {/* Introduction - right side */}
          <div className="md:w-2/3 space-y-4">
            <p
              className="text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              你好！我是 Ritchie，一名热爱技术的全栈开发者。我专注于构建高质量、用户友好的 Web 应用，
              致力于将复杂的技术问题转化为简洁优雅的解决方案。
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              在工作中，我使用 React、TypeScript、Node.js 等现代技术栈，不断探索和实践最佳实践。
              我相信代码不仅是工具，更是一种表达创造力的方式。
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              除了编码，我也热衷于学习新技术、分享知识，并在开源社区贡献自己的力量。
              期待与志同道合的朋友交流合作！
            </p>
          </div>
        </div>

        {/* Brand tag */}
        <div className="text-center">
          <div
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm"
          >
            <span
              className="text-sm font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              品牌标签:
            </span>
            <span
              className="text-sm font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              光谷信息
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
