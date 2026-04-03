import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GoldDivider from '../components/GoldDivider';
import { BUSINESS } from '../data/info';

const fadeUp = { hidden: { opacity: 0, y: 60, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } };

export default function About() {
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
            Notre Histoire
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 120, damping: 14 }}
            className="section-heading !text-4xl md:!text-6xl"
          >
            À Propos de Challenge
          </motion.h1>
          <motion.div initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
            <GoldDivider />
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, type: 'spring', stiffness: 120, damping: 16 }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-[var(--gold)] text-xs tracking-[0.3em] uppercase mb-4">Les Débuts</p>
                <h2 className="font-display text-2xl md:text-3xl font-light tracking-wider uppercase mb-6">
                  Né de la Passion
                </h2>
                <p className="text-[var(--silver)] text-sm leading-relaxed mb-4">
                  Challenge Resto Lounge est né d'une vision : créer quelque chose d'extraordinaire à Hammamet Nord — 
                  un espace où la gastronomie d'exception rencontre une vie nocturne inoubliable. Chaque détail, de 
                  l'éclairage ambiant au menu soigneusement élaboré, a été conçu pour défier l'ordinaire.
                </p>
                <p className="text-[var(--silver)] text-sm leading-relaxed">
                  Nous croyons que dîner ne se résume pas à la nourriture — c'est l'expérience complète. 
                  L'ambiance, la musique, le service et les personnes autour de vous se réunissent 
                  pour créer des moments inoubliables.
                </p>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] bg-gradient-to-br from-[var(--charcoal)] to-[var(--black)] border border-[var(--gold)]/10 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="font-display text-6xl md:text-7xl text-[var(--gold)]/20">CRL</div>
                    <div className="w-16 h-[1px] bg-[var(--gold)]/30 mx-auto my-4" />
                    <p className="text-xs tracking-[0.2em] uppercase text-[var(--silver)]">Depuis 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 px-4 bg-[var(--charcoal)]/30">
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, type: 'spring', stiffness: 120, damping: 16 }} className="text-center mb-12">
            <p className="text-[var(--gold)] text-xs tracking-[0.3em] uppercase mb-4">Notre Philosophie</p>
            <h2 className="section-heading">Ce Qui Nous Anime</h2>
            <GoldDivider />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Excellence', icon: '✦', desc: 'Nous poursuivons la perfection dans chaque plat, chaque cocktail et chaque interaction. Sans compromis.' },
              { title: 'Innovation', icon: '◆', desc: 'Notre menu évolue avec les saisons, mêlant techniques classiques et saveurs modernes audacieuses.' },
              { title: 'Expérience', icon: '★', desc: 'Chaque visite est un voyage — du premier pas à travers nos portes jusqu\'au dernier verre de la nuit.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, type: 'spring', stiffness: 150, damping: 18 }}
                className="border border-[var(--gold)]/10 p-8 text-center hover:border-[var(--gold)]/30 transition-colors duration-500 card-3d glow-border"
              >
                <div className="text-[var(--gold)] text-2xl mb-4">{item.icon}</div>
                <h3 className="font-display text-xl tracking-[0.15em] uppercase mb-4">{item.title}</h3>
                <p className="text-[var(--silver)] text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, type: 'spring', stiffness: 120, damping: 16 }}>
          <h2 className="section-heading mb-2">Venez Vivre l'Expérience</h2>
          <GoldDivider />
          <p className="section-subheading mt-4 mb-8">
            Les mots ne suffisent pas. Venez voir, goúter et ressentir la différence Challenge.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/reservations" className="btn-gold-filled">Réserver une Table</Link>
            <Link to="/menu" className="btn-gold">Voir Notre Menu</Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
