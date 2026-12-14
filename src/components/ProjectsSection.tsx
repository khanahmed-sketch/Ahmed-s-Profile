import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Github } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'java', label: 'Java & OOP' },
  { id: 'web', label: 'Web Development' },
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(PROJECTS, selectedCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-xs font-medium tracking-wider text-cyan-400">
                03. Featured Projects
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
                Academic systems and web applications built from scratch
              </h2>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter projects by technology focus"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#0B101E] p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = selectedCategory === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedCategory(option.id)}
                      aria-pressed={isActive}
                      className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <span
                data-testid="project-count"
                className="font-mono-tabular text-xs text-slate-400 whitespace-nowrap"
              >
                {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div
          data-testid="projects-grid"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 70}>
              <article className="glass-surface glass-surface-hover group flex h-full flex-col overflow-hidden rounded-2xl p-4 sm:p-5">
                {/* Thumbnail with zero-broken-image CSS fallback */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0B1020]">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} project showcase`}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-[#0E162B] to-blue-950 p-6 text-center">
                      <FolderGit2 className="h-9 w-9 text-cyan-400" aria-hidden="true" />
                      <span className="font-display text-base font-semibold text-slate-100">
                        {project.title}
                      </span>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14]/75 via-transparent to-transparent"
                  />
                </div>

                {/* Card Body */}
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-mono-tabular text-cyan-300">
                      {project.categoryLabel}
                    </span>
                    <span className="font-mono-tabular">{project.year}</span>
                  </div>

                  <h3 className="font-display mt-2 text-xl font-semibold text-slate-50">
                    {project.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.shortDescription}
                  </p>

                  {/* Unboxed crisp technology stack line */}
                  <p className="font-mono-tabular mt-4 border-t border-slate-800/70 pt-3 text-xs text-slate-300">
                    {project.technologies.join(' · ')}
                  </p>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Open live demo details for ${project.title}`}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-blue-600/90 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
