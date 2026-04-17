import { ProjectCard } from './ProjectCard'
import { projects } from '../../data/projects'

export function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-4"
      style={{ backgroundColor: 'var(--gradient-start)' }}
      aria-labelledby="projects-title"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2
            id="projects-title"
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            项目作品
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            以下是我参与开发的一些代表性项目
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
