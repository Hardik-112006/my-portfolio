import { profile, projects, viewerProfiles, type ProfileId, type Project } from '../data/portfolio';
import { RevealText } from './fx';
import ProjectCard from './ProjectCard';

/**
 * ORIGINALS — responsive multi-column showcase of featured full-stack projects,
 * ordered and framed according to the active audience profile.
 */
export default function Originals({ onOpen, profileId }: { onOpen: (p: Project) => void; profileId: ProfileId }) {
  const activeProfile = viewerProfiles.find((p) => p.id === profileId) ?? viewerProfiles[0];
  const orderedProjects = [...projects].sort((a, b) => {
    const ia = activeProfile.projectOrder.indexOf(a.id);
    const ib = activeProfile.projectOrder.indexOf(b.id);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  return (
    <div className="gutter">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
            <span className="h-px w-8 bg-crimson-2" /> {activeProfile.projectsHeading.kicker}
          </p>
          <RevealText
            key={`proj-title-${profileId}`}
            as="h2"
            text={activeProfile.projectsHeading.title}
            className="font-display text-[clamp(3.2rem,7vw,6.2rem)] leading-[0.85] text-bone"
          />
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mist">
            {activeProfile.projectsHeading.description}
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
        {orderedProjects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={() => onOpen(p)} />
        ))}
      </div>
    </div>
  );
}
