import { profile, projects, type Project } from '../data/portfolio';
import { RevealText } from './fx';
import ProjectCard from './ProjectCard';

/**
 * ORIGINALS — responsive multi-column showcase of featured full-stack projects.
 */
export default function Originals({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <div className="gutter">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
            <span className="h-px w-8 bg-crimson-2" /> {projects.length} Originals · {projects[0].year}
          </p>
          <RevealText as="h2" text="FEATURED PROJECTS" className="font-display text-[clamp(3.2rem,7vw,6.2rem)] leading-[0.85] text-bone" />
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mist">
            Three flagship full-stack productions — ReceiptMind, TechNeekX, and DoctorQueue — featuring multi-agent AI, RBAC, RESTful APIs, and PostgreSQL. Open any project for full details.
          </p>
        </div>

        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          data-cursor="link"
          className="glass group inline-flex w-fit shrink-0 items-center gap-3 rounded-xl px-5 py-3 text-sm font-semibold text-bone transition hover:border-white/25 hover:bg-white/10"
        >
          <span>More on GitHub</span>
          <span className="text-base text-crimson-2 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={() => onOpen(p)} />
        ))}
      </div>
    </div>
  );
}
