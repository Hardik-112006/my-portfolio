import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

export default function FinalCTA({ onReplay }: { onReplay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.6em', '0.02em']);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(16px)', 'blur(0px)']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  const ctas = [
    { label: 'Email Me', href: `mailto:${profile.email}?subject=${encodeURIComponent("Let's Build Something Great")}`, primary: true, cursor: 'play' },
    { label: 'GitHub', href: profile.links.github, cursor: 'link' },
    ...(profile.links.linkedin ? [{ label: 'LinkedIn', href: profile.links.linkedin, cursor: 'link' }] : []),
    { label: 'Call', href: `tel:${profile.phone.replace(/\s+/g, '')}`, cursor: 'link' },
  ];

  return (
    <section id="contact" ref={ref} className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.18),transparent_70%)]" />
      <Particles count={36} />

      <motion.p
        className="relative mb-6 text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        The Next Episode
      </motion.p>
      <motion.h2
        className="relative max-w-5xl font-display leading-[0.88] text-bone"
        style={{ fontSize: 'clamp(2.8rem, 9vw, 8.2rem)', letterSpacing: spacing, filter: blur, opacity }}
      >
        HAVE AN IDEA? LET&apos;S BUILD SOMETHING GREAT.
      </motion.h2>

      <motion.div
        className="relative mt-10 max-w-2xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.3, ease: EASE, delay: 0.04 }}
      >
        <p className="text-sm leading-relaxed text-bone/80 sm:text-base">
          I am always interested in exciting development opportunities, collaborations, open-source contributions, and challenging technical projects.
        </p>
        <p className="mt-6 font-sans text-xl font-semibold tracking-[0.2em] text-bone sm:text-2xl">{profile.displayName.toUpperCase()}</p>
        <p className="mt-1.5 text-xs font-semibold tracking-[0.3em] text-mist sm:text-sm">{profile.role.toUpperCase()}</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-mist">
          <a href={`mailto:${profile.email}`} className="hover:text-bone">{profile.email}</a>
          <span className="h-1 w-1 rounded-full bg-smoke" />
          <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="hover:text-bone">{profile.phone}</a>
          <span className="h-1 w-1 rounded-full bg-smoke" />
          <span>{profile.location}</span>
        </div>
      </motion.div>

      <motion.div
        className="relative mt-10 flex flex-wrap justify-center gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.04, delayChildren: 0.06 }}
      >
        {ctas.map((c) => (
          <motion.div key={c.label} variants={{ hidden: { opacity: 0, y: 12, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: EASE } } }}>
            <Magnetic>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                data-cursor={c.cursor}
                className={`flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-bold tracking-[0.12em] transition ${
                  c.primary ? 'bg-crimson text-white shadow-[0_0_50px_rgba(229,19,43,0.5)] hover:bg-crimson-2' : 'border border-white/25 text-bone hover:border-bone hover:bg-white/10'
                }`}
              >
                {c.primary && <span>▶</span>}
                {c.label.toUpperCase()}
                {!c.primary && <span className="text-mist">↗</span>}
              </a>
            </Magnetic>
          </motion.div>
        ))}
      </motion.div>

      <div className="relative mt-16 flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-[0.24em] text-smoke">
        <button type="button" onClick={() => scrollTo(0, { offset: 0 })} className="hover:text-bone">
          ↺ WATCH AGAIN
        </button>
        <button type="button" onClick={onReplay} className="hover:text-bone">
          ▶ REPLAY OPENING
        </button>
      </div>

      <footer className="absolute inset-x-0 bottom-0 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
        <div className="mb-2 text-base">
          <SeriesMark />
        </div>
        <p className="text-[11px] leading-relaxed text-smoke">
          © {new Date().getFullYear()} {profile.displayName}. A personal, streaming-inspired portfolio — not affiliated with any streaming service.
        </p>
      </footer>
    </section>
  );
}
