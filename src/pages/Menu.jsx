import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GoldDivider from '../components/GoldDivider';
import { MENU_DATA } from '../data/menu';

const fadeUp = { hidden: { opacity: 0, y: 60, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } };

export default function Menu() {
  const categories = Object.keys(MENU_DATA);
  const [active, setActive] = useState(categories[0]);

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
            Excellence Culinaire
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 120, damping: 14 }}
            className="section-heading !text-4xl md:!text-6xl"
          >
            Notre Menu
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
            Chaque plat raconte une histoire. Chaque saveur est une aventure.
          </motion.p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 sm:px-6 py-2 text-xs sm:text-sm tracking-[0.12em] uppercase transition-all duration-400 border ${
                  active === cat
                    ? 'border-[var(--gold)] bg-[var(--gold)] text-[var(--black)] font-semibold'
                    : 'border-[var(--gold)]/20 text-[var(--silver)] hover:border-[var(--gold)]/50 hover:text-[var(--cream)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
            >
              {MENU_DATA[active].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 25, x: -10 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 200, damping: 20 }}
                  className="group border-b border-[var(--gold)]/10 pb-4 hover:border-[var(--gold)]/30 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg sm:text-xl tracking-wider text-[var(--cream)] group-hover:text-[var(--gold)] transition-colors">
                      {item.name}
                    </h3>
                    <span className="font-display text-lg text-[var(--gold)] whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-[var(--silver)] text-xs sm:text-sm mt-1 tracking-wide">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Note */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <GoldDivider />
          <p className="text-[var(--silver)] text-xs tracking-wider mt-6 leading-relaxed">
            Prix en Dinars Tunisiens (DT). Tous les plats sont préparés fraîchement à la commande.
            Veuillez informer votre serveur de tout régime alimentaire ou allergie.
          </p>
        </div>
      </section>
    </div>
  );
}
