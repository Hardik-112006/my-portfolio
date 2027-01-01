import { motion } from 'framer-motion';
import { education, experience, profile } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

export default function About() {
  const facts = [
    { k: 'Education', v: education[0].degree, s: `${education[0].school} · ${education[0].period} · ${education[0].score}` },
    { k: 'Secondary', v: education[1].degree, s: `${education[1].school} · ${education[1].period} · ${education[1].score}` },
    { k: 'Open Source', v: `${experience[0].role} · EWOC 2026`, s: `${experience[0].period} · 10+ Pull Requests` },
    { k: 'Leadership', v: `${experience[1].role}, ${experience[1].company}`, s: `${experience[1].period} · 3,000+ members · 500+ participants` },
  ];

  return (
    <>
      <SectionHeading kicker="The Pilot" title="About Me" />
      <div className="gutter grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <motion.div
          className="mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <Tilt max={4} className="group rounded-2xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-ink-2 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),0_0_40px_-12px_rgba(96,165,250,0.16)]">
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,rgba(148,163,184,0.12),transparent_65%)]" />
              <img
                src="/assets/portrait-720.webp"
                srcSet={profile.portrait.srcSet}
                sizes="(max-width: 1024px) 90vw, 40vw"
                width={720}
                height={856}
                alt={profile.portrait.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-200 ease-out group-hover:scale-[1.03]"
              />
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.3em] text-crimson-2">STARRING</p>
                  <p className="font-display text-3xl leading-none text-bone">{profile.displayName}</p>
                </div>
                <span className="rounded border border-white/30 bg-black/40 px-2 py-0.5 text-[10px] font-bold text-bone backdrop-blur-sm">BBDU · 8.02</span>
              </div>
            </div>
          </Tilt>
        </motion.div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <p className="font-display text-4xl leading-none tracking-wide text-bone sm:text-5xl">{profile.firstName}</p>
            <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.26em] text-crimson-2 sm:text-sm">{profile.role}</p>
            <p className="mt-4 font-serif text-[clamp(1.45rem,2.8vw,2.2rem)] italic leading-[1.2] text-bone">
              &ldquo;{profile.aboutQuote}&rdquo;
            </p>
          </motion.div>

          <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-bone/80">
            {profile.summaryParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-mist">— {profile.location}</p>

          <motion.dl
            className="mt-8 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.04 }}
          >
            {facts.map((f) => (
              <motion.div
                key={f.k}
                className="bg-ink-2 p-4 sm:p-5"
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } } }}
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">{f.k}</dt>
                <dd className="mt-1.5 text-base font-semibold text-bone">{f.v}</dd>
                <dd className="mt-0.5 text-xs text-mist">{f.s}</dd>
              </motion.div>
            ))}
          </motion.dl>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">Technical Interests</p>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((item) => (
                  <span key={item} className="glass rounded-full px-3 py-1 text-xs font-medium text-bone">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">Relevant Coursework</p>
              <div className="flex flex-wrap gap-2">
                {profile.coursework.map((c) => (
                  <span key={c} className="rounded-full border border-white/10 bg-ink-2 px-3 py-1 text-xs font-medium text-mist">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
