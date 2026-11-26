import { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectItem } from '../data/projects';
import { profile } from '../data/profile';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  const hasCustomImage = Boolean(project.image) && !imgError;
  const resolvedGithubUrl = project.githubUrl?.trim() || profile.contact.github;
  const hasSpecificRepo = Boolean(project.githubUrl?.trim());
  const hasLiveDemo = Boolean(project.liveDemoUrl?.trim());

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col rounded-2xl bg-[#351B48]/75 backdrop-blur-md border border-[#A987B8]/20 overflow-hidden hover:border-[#C5A6D6]/50 hover:-translate-y-1 transition-all duration-200 shadow-[0_18px_45px_-20px_rgba(10,3,15,0.8)]"
    >
      {/* Thumbnail Slot */}
      <div className="p-3 pb-0">
        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#A987B8]/15 bg-[#17091F]">
          {hasCustomImage ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300">
              <ProjectThumbnail
                title={project.title}
                variant={project.visualVariant}
              />
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6 sm:p-7">
        <p className="text-xs font-medium text-[#C5A6D6] tracking-wide mb-1.5">
          {project.subtitle}
        </p>

        <h3 className="font-serif text-2xl font-semibold text-[#F4E9E8] tracking-tight mb-3 group-hover:text-[#C5A6D6] transition-colors">
          {project.title}
        </h3>

        <p className="text-sm sm:text-[15px] text-[#F4E9E8]/80 leading-relaxed mb-6 flex-1">
          {project.description}
        </p>

        {/* Technologies Used (Clean unboxed editorial metadata with separators) */}
        <div className="pt-4 mb-6 border-t border-[#A987B8]/15">
          <span className="sr-only">Technologies used:</span>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#BFAEC8]">
            {project.technologies.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2.5">
                <span className="text-[#F4E9E8]/90">{tech}</span>
                {idx < project.technologies.length - 1 && (
                  <span aria-hidden="true" className="text-[#A987B8]/50">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={resolvedGithubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              hasSpecificRepo
                ? `View ${project.title} source on GitHub`
                : `View Yaswanthi G. GitHub profile for ${project.title}`
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2A1238] border border-[#A987B8]/30 text-xs font-semibold text-[#F4E9E8] hover:bg-[#C5A6D6] hover:text-[#17091F] hover:border-[#C5A6D6] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A6D6]"
          >
            <Github className="w-3.5 h-3.5" />
            <span>{hasSpecificRepo ? 'GitHub' : 'GitHub Profile'}</span>
          </a>

          {hasLiveDemo && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#A987B8] to-[#C5A6D6] text-xs font-semibold text-[#17091F] hover:brightness-105 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E9E8]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
