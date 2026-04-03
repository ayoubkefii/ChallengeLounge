import React from 'react';
import { motion } from 'framer-motion';
import GoldDivider from '../components/GoldDivider';
import { BUSINESS } from '../data/info';

const fadeUp = { hidden: { opacity: 0, y: 60, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } };

const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Bonjour ! Je souhaite faire une réservation au Challenge Resto Lounge.')}`;

export default function Reservations() {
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
            Rejoignez-Nous
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 120, damping: 14 }}
            className="section-heading !text-4xl md:!text-6xl"
          >
            Réservations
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
            Prêt à réserver votre table ? Contactez-nous directement — nous serons ravis de vous accueillir.
          </motion.p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Call Us */}
            <motion.a
              href={`tel:${BUSINESS.phone}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 130, damping: 16 }}
              className="group border border-[var(--gold)]/15 hover:border-[var(--gold)]/40 p-8 md:p-10 text-center transition-all duration-500 block card-3d glow-border"
            >
              <div className="w-16 h-16 mx-auto mb-5 border border-[var(--gold)]/20 group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)]/10 flex items-center justify-center rounded-full transition-all duration-500">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <h3 className="font-display text-2xl tracking-[0.12em] uppercase text-[var(--cream)] mb-3 group-hover:text-[var(--gold)] transition-colors">
                Appelez-Nous
              </h3>
              <p className="text-[var(--gold)] text-lg tracking-wider mb-3">{BUSINESS.phone}</p>
              <p className="text-[var(--silver)] text-sm leading-relaxed">
                Appelez-nous directement pour réserver votre table. Nous vous trouverons la place parfaite.
              </p>
            </motion.a>

            {/* WhatsApp */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.12, type: 'spring', stiffness: 130, damping: 16 }}
              className="group border border-[#25D366]/15 hover:border-[#25D366]/40 p-8 md:p-10 text-center transition-all duration-500 block card-3d"
            >
              <div className="w-16 h-16 mx-auto mb-5 border border-[#25D366]/20 group-hover:border-[#25D366] group-hover:bg-[#25D366]/10 flex items-center justify-center rounded-full transition-all duration-500">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <h3 className="font-display text-2xl tracking-[0.12em] uppercase text-[var(--cream)] mb-3 group-hover:text-[#25D366] transition-colors">
                WhatsApp
              </h3>
              <p className="text-[#25D366] text-lg tracking-wider mb-3">Écrivez-Nous</p>
              <p className="text-[var(--silver)] text-sm leading-relaxed">
                Envoyez-nous un message sur WhatsApp pour une réservation rapide et facile.
              </p>
            </motion.a>
          </div>

          {/* Social Media */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 130, damping: 16 }}
            className="border border-[var(--gold)]/10 p-8 md:p-10 text-center mb-12"
          >
            <h3 className="font-display text-xl tracking-[0.15em] uppercase text-[var(--gold)] mb-3">
              Ou Contactez-Nous sur les Réseaux Sociaux
            </h3>
            <p className="text-[var(--silver)] text-sm mb-6 max-w-md mx-auto leading-relaxed">
              Écrivez-nous sur nos réseaux sociaux pour réserver votre table ou poser vos questions.
            </p>
            <div className="flex items-center justify-center gap-5">
              <a href={BUSINESS.socials.instagram} target="_blank" rel="noopener noreferrer"
                className="w-14 h-14 border border-[var(--gold)]/20 hover:border-[var(--gold)] hover:bg-[var(--gold)]/10 flex items-center justify-center text-[var(--gold)] transition-all duration-400 rounded-full">
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href={BUSINESS.socials.facebook} target="_blank" rel="noopener noreferrer"
                className="w-14 h-14 border border-[var(--gold)]/20 hover:border-[var(--gold)] hover:bg-[var(--gold)]/10 flex items-center justify-center text-[var(--gold)] transition-all duration-400 rounded-full">
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href={BUSINESS.socials.tiktok} target="_blank" rel="noopener noreferrer"
                className="w-14 h-14 border border-[var(--gold)]/20 hover:border-[var(--gold)] hover:bg-[var(--gold)]/10 flex items-center justify-center text-[var(--gold)] transition-all duration-400 rounded-full">
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46V13.2a8.16 8.16 0 005.58 2.17v-3.45a4.85 4.85 0 01-4-.23z"/></svg>
              </a>
            </div>
          </motion.div>

          {/* Hours & Location side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Hours */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1, type: 'spring', stiffness: 130, damping: 16 }}
              className="border border-[var(--gold)]/10 p-6 md:p-8"
            >
              <h3 className="font-display text-xl tracking-[0.15em] uppercase text-[var(--gold)] mb-5">
                Horaires d'Ouverture
              </h3>
              <div className="space-y-3">
                {BUSINESS.hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between text-sm">
                    <span className="text-[var(--cream)] tracking-wider">{h.day}</span>
                    <span className="text-[var(--silver)]">{h.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Location */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2, type: 'spring', stiffness: 130, damping: 16 }}
              className="border border-[var(--gold)]/10 p-6 md:p-8"
            >
              <h3 className="font-display text-xl tracking-[0.15em] uppercase text-[var(--gold)] mb-4">
                Nous Trouver
              </h3>
              <p className="text-[var(--silver)] text-sm mb-6 leading-relaxed">{BUSINESS.address}</p>
              <a
                href={BUSINESS.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold !py-2.5 !px-6 !text-[11px]"
              >
                Ouvrir dans Google Maps
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
