import type { Project } from '../../data/projects'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className="group rounded-xl overflow-hidden bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2"
      tabIndex={0}
      aria-labelledby={`project-${project.id}-title`}
    >
      {/* Project screenshot */}
      <div className="aspect-video overflow-hidden bg-slate-200 dark:bg-slate-700">
        <img
          src={project.image}
          alt={`${project.name} 项目截图`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 225"%3E%3Crect fill="%2364748b" width="400" height="225"/%3E%3Ctext fill="%23fff" font-family="sans-serif" font-size="24" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3E项目截图%3C/text%3E%3C/svg%3E'
          }}
        />
      </div>

      {/* Project info */}
      <div className="p-4">
        <h3
          id={`project-${project.id}-title`}
          className="text-lg font-bold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {project.name}
        </h3>

        <p
          className="text-sm mb-3 line-clamp-2"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.description}
        </p>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs rounded-full bg-slate-100 dark:bg-slate-700"
                style={{ color: 'var(--text-secondary)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
