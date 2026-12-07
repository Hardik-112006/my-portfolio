import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { ProjectArt } from './Poster';

export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <motion.article
      className="w-[88vw] shrink-0 snap-start sm:w-[70vw] lg:w-[48vw] xl:w-[46vw]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px -10% 0px 0px' }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: EASE }}
    >
      <Tilt max={3} className="group w-full rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="view"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Open ${project.title}`}
          className="focus-ring relative flex min-h-[450px] w-full flex-col justify-between overflow-hidden rounded-2xl px-4 py-5 ring-1 ring-white/10 transition duration-200 group-hover:shadow-[0_28px_60px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25 sm:min-h-[480px] sm:px-5 sm:py-6 lg:min-h-[500px]"
        >
          <motion.div layoutId={`art-${project.id}`} className="absolute inset-0 overflow-hidden rounded-2xl" transition={{ duration: 0.25, ease: EASE }}>
            <div className="absolute inset-0 transition-transform duration-300 ease-[var(--ease-cine)] group-hover:scale-[1.03]">
              <ProjectArt project={project} />
            </div>
          </motion.div>

          {/* top metadata bar */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: project.palette.accent }} />
              <span className="text-[10px] font-bold tracking-[0.28em] text-bone/80">FEATURED BUILD</span>
            </div>
            <span className="rounded border border-white/25 bg-black/30 px-2 py-0.5 text-[10px] font-bold text-bone backdrop-blur-sm">{project.year}</span>
          </div>

          {/* bottom content */}
          <div className="relative z-10 mt-8 w-full min-w-0">
            <p className="mb-1.5 w-full text-[11px] font-semibold uppercase tracking-[0.2em] text-mist">{project.genre}</p>
            <motion.h3
              layoutId={`title-${project.id}`}
              className="w-full font-display text-[clamp(1.45rem,2.2vw,2.15rem)] leading-[1.06] tracking-[0.015em] text-bone break-words"
            >
              {project.title}
            </motion.h3>
            <p className="mt-2.5 w-full max-w-none text-sm leading-relaxed text-bone/80 sm:text-[15px]">{project.logline}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-bone/90 backdrop-blur-sm">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="flex min-h-10 items-center gap-2 rounded-md bg-bone px-4 py-2 text-sm font-bold text-ink transition group-hover:bg-white sm:px-5">
                ▶ View Project
              </span>
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-10 items-center gap-2 rounded-md border border-sky-400/40 bg-sky-500/20 px-4 py-2 text-sm font-semibold text-bone backdrop-blur-sm transition hover:bg-sky-500/35"
                >
                  Live Demo ↗
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-10 items-center gap-2 rounded-md border border-white/25 bg-black/35 px-4 py-2 text-sm font-semibold text-bone backdrop-blur-sm transition hover:border-bone"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
