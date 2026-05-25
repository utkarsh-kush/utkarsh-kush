'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  const stagger = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.18, delayChildren: 0.5 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-end pb-10 px-6 md:px-10 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-abstract.png"
          alt="Abstract Digital Architecture"
          fill
          className="object-cover opacity-30 mix-blend-screen"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full"
      >
        {/* Decorative accent line (visible on all sizes) */}
        <div className="w-24 h-1 bg-accent rounded-full mx-auto mb-6" />

        {/* Big name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mx-auto mb-8 flex items-center justify-center"
        >
          {/* Animated Anime Character */}
          <motion.div 
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-48 h-48 sm:w-56 sm:h-56 relative rounded-full overflow-hidden border-2 border-accent/30 shadow-[0_0_30px_rgba(212,175,55,0.15)] bg-accent/5"
          >
            <Image
              src="/images/hero-anime.png"
              alt="Anime Character"
              fill
              className="object-cover object-top scale-110"
              priority
            />
          </motion.div>
        </motion.div>
        <motion.h1
          variants={fadeUp}
          className="font-bebas leading-[0.85] uppercase text-[19vw] sm:text-[14vw] md:text-[11vw] lg:text-[9vw] text-center"
        >
          Utkarsh<br />Kushwaha
        </motion.h1>
        <motion.div
          className="flex flex-col items-center gap-6"
        >
          {/* Optional brief description for larger screens */}
          <p className="font-general text-muted text-sm max-w-xs leading-relaxed uppercase tracking-widest hidden sm:block">
            Building digital experiences &amp; exploring the internet&apos;s edges.
          </p>

          {/* Scroll indicator */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-muted">Scroll</span>
            <div className="w-12 h-12 bg-muted/30 relative overflow-hidden rounded-full">
              <motion.div
                className="h-full w-full bg-accent absolute top-0 left-0"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
