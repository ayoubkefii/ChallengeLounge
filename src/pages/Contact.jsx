import React from 'react';
import { motion } from 'framer-motion';
import GoldDivider from '../components/GoldDivider';
import { BUSINESS } from '../data/info';

const fadeUp = { hidden: { opacity: 0, y: 60, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } };

export default function Contact() {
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
            Contactez-Nous
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 120, damping: 14 }}
            className="section-heading !text-4xl md:!text-6xl"
          >
            Contact
          </motion.h1>
          <motion.div initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
            <GoldDivider />
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} transition={{ type: 'spring', stiffness: 120, damping: 16 }}>
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-xl tracking-[0.15em] uppercase text-[var(--gold)] mb-4">
                  Rendez-Nous Visite
                </h3>
                <p className="text-[var(--silver)] text-sm leading-relaxed mb-2">
                  {BUSINESS.address}
                </p>
                <a
                  href={BUSINESS.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--gold)] text-sm hover:underline tracking-wider"
                >
                  Voir sur Google Maps &rarr;
                </a>
              </div>

              <div>
                <h3 className="font-display text-xl tracking-[0.15em] uppercase text-[var(--gold)] mb-4">
                  Appelez-Nous
                </h3>
                <a href={`tel:${BUSINESS.phone}`} className="text-[var(--cream)] text-lg hover:text-[var(--gold)] transition-colors tracking-wider">
                  {BUSINESS.phone}
                </a>
              </div>

              <div>
                <h3 className="font-display text-xl tracking-[0.15em] uppercase text-[var(--gold)] mb-4">
                  Envoyez un Email
                </h3>
                <a href={`mailto:${BUSINESS.email}`} className="text-[var(--cream)] text-sm hover:text-[var(--gold)] transition-colors tracking-wider">
                  {BUSINESS.email}
                </a>
              </div>

              <div>
                <h3 className="font-display text-xl tracking-[0.15em] uppercase text-[var(--gold)] mb-4">
                  Horaires d'Ouverture
                </h3>
                <div className="space-y-2">
                  {BUSINESS.hours.map((h) => (
                    <div key={h.day} className="flex items-center justify-between text-sm max-w-xs">
                      <span className="text-[var(--cream)] tracking-wider">{h.day}</span>
                      <span className="text-[var(--silver)]">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl tracking-[0.15em] uppercase text-[var(--gold)] mb-4">
                  Suivez-Nous
                </h3>
                <div className="flex gap-4">
                  <a href={BUSINESS.socials.instagram} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--black)] transition-all">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                  <a href={BUSINESS.socials.facebook} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--black)] transition-all">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a href={BUSINESS.socials.tiktok} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--black)] transition-all">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46V13.2a8.16 8.16 0 005.58 2.17v-3.45a4.85 4.85 0 01-4-.23z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} transition={{ delay: 0.2, type: 'spring', stiffness: 120, damping: 16 }}>
            <div className="border border-[var(--gold)]/10 overflow-hidden h-full min-h-[400px]">
              <iframe
                src={BUSINESS.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400, filter: 'invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Emplacement Challenge Resto Lounge"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
