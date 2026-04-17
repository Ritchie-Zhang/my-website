import { HeroBackground } from './HeroBackground'
import { useParticleCanvas } from './useParticleCanvas'

export function Hero() {
  const canvasRef = useParticleCanvas()

  return (
    <section
      id="hero"
      className="relative min-h-screen h-[100dvh] flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background layer */}
      <HeroBackground>
        {/* Canvas for particles */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        />
      </HeroBackground>

      {/* Content layer */}
      <div className="relative z-10 text-center px-4 max-w-2xl">
        {/* Name */}
        <h1
          className="text-5xl md:text-6xl font-bold mb-4 max-w-lg mx-auto break-words"
          style={{ color: 'var(--text-primary)' }}
        >
          Ritchie
        </h1>

        {/* Profession */}
        <p
          className="text-xl md:text-2xl font-medium mb-4"
          style={{ color: 'var(--text-secondary)' }}
        >
          全栈开发者
        </p>

        {/* One-line introduction */}
        <p
          className="text-base md:text-lg max-w-md mx-auto mb-8"
          style={{ color: 'var(--text-secondary)' }}
        >
          用现代技术构建优雅的解决方案
        </p>

        {/* CTA button */}
        <a
          href="#projects"
          className="inline-block px-8 py-3 text-lg font-semibold rounded-lg bg-white/20 hover:bg-white/30 dark:bg-black/30 dark:hover:bg-black/40 backdrop-blur-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          style={{ color: 'var(--text-primary)' }}
        >
          查看我的项目
        </a>
      </div>
    </section>
  )
}
