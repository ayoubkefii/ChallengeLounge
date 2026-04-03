import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GoldDivider from '../components/GoldDivider';
import { ATMOSPHERE_ITEMS } from '../data/menu';

const fadeUp = { hidden: { opacity: 0, y: 60, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } };

export default function Atmosphere() {
  return (
    <div className="page-wrapper">
      {/* Page Header */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--charcoal)] to-[var(--black)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            className="text-[var(--gold)] text-xs tracking-[0.3em] uppercase mb-4"
          >
            L'Ambiance
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 120, damping: 14 }}
            className="section-heading !text-4xl md:!text-6xl"
          >
            Ambiance
          </motion.h1>
          <motion.div initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
            <GoldDivider />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 150, damping: 18 }}
            className="section-subheading mt-4"
          >
            Six espaces uniques, une expérience inoubliable.
          </motion.p>
        </div>
      </section>

      {/* Atmosphere Grid */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ATMOSPHERE_ITEMS.map((item, i) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, type: 'spring', stiffness: 130, damping: 16 }}
              className="group relative overflow-hidden border border-[var(--gold)]/10 hover:border-[var(--gold)]/30 transition-all duration-500 card-3d glow-border"
              style={{ background: item.gradient }}
            >
              <div className="aspect-[4/3] sm:aspect-[3/4] flex flex-col items-center justify-center p-8 text-center">
                <div className="w-12 h-12 border border-[var(--gold)]/20 flex items-center justify-center mb-4 group-hover:border-[var(--gold)]/50 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 16 16" fill="var(--gold)" opacity="0.6">
                    <path d="M8 0L10 6L16 8L10 10L8 16L6 10L0 8L6 6L8 0Z" />
                  </svg>
                </div>
                <h3 className="font-display text-xl sm:text-2xl tracking-[0.1em] uppercase text-[var(--cream)] mb-3">
                  {item.label}
                </h3>
                <p className="text-[var(--silver)] text-xs sm:text-sm leading-relaxed max-w-xs">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 px-4 text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, type: 'spring', stiffness: 120, damping: 16 }}>
          <h2 className="section-heading mb-2">Ressentez l'Énergie</h2>
          <GoldDivider />
          <p className="section-subheading mt-4 mb-8">
            Des dîners intimes aux soirées vibrantes du week-end — il y a un espace pour chaque humeur.
          </p>
          <Link to="/reservations" className="btn-gold-filled">Réservez Votre Expérience</Link>
        </motion.div>
      </section>
    </div>
  );
}
