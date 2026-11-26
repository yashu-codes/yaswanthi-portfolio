import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-[#A987B8]/12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs tracking-[0.2em] text-[#C5A6D6] uppercase mb-3">
            Featured Projects
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4E9E8] tracking-tight mb-4">
            Things I&apos;ve Been Building
          </h2>
          <p className="text-base text-[#BFAEC8] leading-relaxed">
            A collection of projects where ideas meet code, experimentation and practical problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
