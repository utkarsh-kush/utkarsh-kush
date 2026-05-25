'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

/* ── reusable highlighted word ─────────────────────────────────── */
function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <motion.span
        className="absolute inset-0 bg-accent/20 rounded-sm origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
        viewport={{ once: true }}
      />
      <span className="relative text-accent">{children}</span>
    </span>
  );
}

/* ── skill pill ─────────────────────────────────────────────────── */
function Pill({ label, delay }: { label: string; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      viewport={{ once: true }}
      className="px-4 py-2 text-xs uppercase tracking-widest border border-white/10 rounded-full text-muted hover:border-accent hover:text-accent transition-colors duration-300 cursor-default"
    >
      {label}
    </motion.span>
  );
}

/* ── main component ─────────────────────────────────────────────── */
export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const skills = [
    'Web Development',
    'Full Stack',
    'Cybersecurity',
    'UI Design',
    'Deep Research',
    'Web Scraping',
    'Interface Design',
    'Security Concepts',
  ];

  return (
    <section id="about" ref={ref} className="py-24 md:py-36 px-6 md:px-10 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* ── Section label ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-accent uppercase tracking-[0.3em] text-xs mb-10"
        >
          01 / About
        </motion.p>

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — Text */}
          <div className="flex flex-col gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
              className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl leading-[1.05] uppercase"
            >
              Young. <Highlight>Curious.</Highlight>
              <br />Building.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.25 }}
              className="text-muted text-base md:text-lg leading-relaxed font-sans max-w-md"
            >
              I&apos;m <Highlight>Utkarsh Kushwaha</Highlight>, a Class 11 student from{' '}
              <Highlight>Uttar Pradesh, India</Highlight> — exploring the full depth of
              web development, cybersecurity, and digital experience design.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.35 }}
              className="text-muted text-sm leading-relaxed font-sans max-w-md"
            >
              I believe in building things that <Highlight>feel premium</Highlight> — not just functional.
              From scraping the web to crafting immersive interfaces, every project is a
              chance to push further.
            </motion.p>

            {/* Skill pills */}
            <div className="flex flex-wrap gap-3 mt-2">
              {skills.map((s, i) => (
                <Pill key={s} label={s} delay={0.05 * i + 0.4} />
              ))}
            </div>
          </div>

          {/* Right — Anime character */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Glow ring behind */}
            <div
              className="absolute inset-0 rounded-full blur-3xl opacity-20"
              style={{ background: 'radial-gradient(circle, #C5A880 0%, transparent 70%)' }}
            />

            {/* Floating anime character */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-64 sm:w-72 md:w-80 aspect-square"
            >
              <Image
                src="/images/anime-student.png"
                alt="Anime student character"
                fill
                className="object-contain drop-shadow-2xl"
              />
            </motion.div>

            {/* Floating tag badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-4 left-4 sm:left-0 bg-background border border-white/10 rounded-2xl px-4 py-3 flex flex-col gap-1 shadow-xl"
            >
              <span className="text-xs text-muted uppercase tracking-widest">Currently</span>
              <span className="text-sm font-display font-medium text-foreground">Exploring the Web</span>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
