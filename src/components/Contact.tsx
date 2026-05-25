'use client';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';

function ContactLink({
  label,
  href,
  delay,
}: {
  label: string;
  href: string;
  delay: number;
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith('mailto') ? '_self' : '_blank'}
      rel="noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      viewport={{ once: true }}
      className="group flex items-center gap-3 text-muted text-sm uppercase tracking-widest font-general hover:text-foreground transition-colors duration-300"
    >
      <span className="w-6 h-[1px] bg-muted/40 group-hover:w-10 group-hover:bg-accent transition-all duration-300" />
      {label}
      <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
    </motion.a>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" ref={ref} className="py-20 sm:py-24 md:py-36 px-4 md:px-6 lg:px-10 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center sm:items-start">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-accent uppercase tracking-[0.3em] text-xs mb-10"
        >
          03 / Contact
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
          className="font-bebas text-[14vw] sm:text-[10vw] md:text-[8vw] lg:text-[6vw] uppercase leading-[0.9] mb-14"
        >
          Let&apos;s shape<br />
          <span className="text-muted">the future.</span>
        </motion.h2>

        {/* Links */}
        <div className="flex flex-col gap-6">
          <ContactLink label="Email — ukkush99@gmail.com" href="mailto:ukkush99@gmail.com" delay={0.25} />
          <ContactLink label="Telegram — @uk_301" href="https://t.me/uk_301" delay={0.35} />
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 w-full border-t border-white/8 pt-8 flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-3 text-[10px] text-muted/50 uppercase tracking-widest font-sans"
        >
          <p>© {new Date().getFullYear()} Utkarsh Kushwaha</p>
          <p>Next.js · Framer Motion · Lenis</p>
        </motion.div>
      </div>
    </section>
  );
}
