'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-0 left-0 w-full px-6 md:px-10 py-5 flex justify-between items-center z-50"
        style={{ backdropFilter: 'blur(12px)', background: 'rgba(5,5,5,0.7)' }}
      >
        {/* Logo */}
        <a href="#" className="font-display font-semibold text-lg md:text-xl tracking-widest uppercase text-foreground">
          U.K.
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex gap-10 text-xs uppercase tracking-widest font-general text-muted">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-accent transition-colors duration-300">
              {l.label}
            </a>
          ))}
        </div>

        {/* Location indicator */}
        <div className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-widest font-sans text-muted">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          UP, India
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 z-50"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-[1.5px] bg-foreground origin-center transition-all"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-[1.5px] bg-foreground"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-[1.5px] bg-foreground origin-center transition-all"
          />
        </button>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-10"
            style={{ background: 'rgba(5,5,5,0.97)' }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="font-bebas text-6xl uppercase tracking-widest text-foreground hover:text-accent transition-colors"
              >
                {l.label}
              </motion.a>
            ))}
            <p className="text-xs text-muted uppercase tracking-widest mt-4">UP, India</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
