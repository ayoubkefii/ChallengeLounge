import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';
import { BUSINESS } from '../data/info';

export default function Preloader({ onComplete }) {
  useEffect(() => {
    const t = setTimeout(onComplete, 2200);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      key="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] bg-[var(--black)] flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.3, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 150, damping: 15 }}
      >
        <Logo size={150} />
      </motion.div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 160 }}
        transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
        className="h-[1px] bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent mt-6"
      />
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 20 }}
        className="font-display text-3xl tracking-[0.3em] uppercase shimmer-gold mt-4"
      >
        {BUSINESS.shortName}
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 200, damping: 20 }}
        className="text-[var(--silver)] text-xs tracking-[0.2em] uppercase mt-1"
      >
        {BUSINESS.subtitle}
      </motion.p>
    </motion.div>
  );
}
