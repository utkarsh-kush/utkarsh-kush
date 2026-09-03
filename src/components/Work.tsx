'use client';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';

export default function Work() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="work" ref={ref} className="py-24 md:py-36 px-6 md:px-10 bg-[#080808]">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-accent uppercase tracking-[0.3em] text-xs mb-10"
        >
          02 / Work
        </motion.p>

        {/* Project card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
          className="group border-t border-white/10 pt-10"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">

            {/* Left */}
            <div className="flex flex-col gap-3">
              {/* Badge */}
              <span className="text-[10px] uppercase tracking-widest px-3 py-1 border border-accent/30 rounded-full text-accent w-fit">
                Co-Owner
              </span>

              <h3 className="font-bebas text-5xl sm:text-7xl md:text-8xl uppercase tracking-tight group-hover:text-accent transition-colors duration-500">
                Study Ocean
              </h3>

              <p className="text-muted text-sm font-sans max-w-sm leading-relaxed">
                Study Ocean built for needy student , who dont have 
                enough money to purchase paid courses.we provide same
                features same as original platform.
                VISIT ONCE.
              </p>
            </div>

            {/* CTA */}
            <a
              href="https://studyocean.site"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-xs uppercase tracking-widest font-sans border border-white/20 px-5 py-3.5 rounded-full hover:bg-foreground hover:text-background transition-all duration-300 shrink-0"
            >
              Visit <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Divider accent line */}
          <motion.div
            className="mt-10 h-[1px] bg-white/5 relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <motion.div
              className="absolute top-0 left-0 h-full bg-accent"
              initial={{ width: 0 }}
              animate={inView ? { width: '100%' } : {}}
              transition={{ duration: 1.2, delay: 0.5, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
