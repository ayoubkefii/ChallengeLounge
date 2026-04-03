import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ThreeHero from '../components/ThreeHero';
import GoldDivider from '../components/GoldDivider';
import Logo from '../components/Logo';
import { BUSINESS, REVIEWS } from '../data/info';

const fadeUp = { hidden: { opacity: 0, y: 60, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } };

function StarRating({ rating }) {
  return (
    <div className="review-stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill={s <= rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function CounterItem({ end, label }) {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const step = Math.ceil(end / 60);
          const interval = setInterval(() => {
            start += step;
            if (start >= end) { setCount(end); clearInterval(interval); }
            else setCount(start);
          }, 30);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-3xl sm:text-4xl md:text-5xl text-[var(--gold)]">{count}+</div>
      <div className="text-xs tracking-[0.15em] uppercase text-[var(--silver)] mt-2">{label}</div>
    </div>
  );
}

function ReviewsSection() {
  const scrollRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const check = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 10);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', check, { passive: true });
    check();
    return () => el.removeEventListener('scroll', check);
  }, []);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const w = el.querySelector('.review-card')?.offsetWidth || 320;
    el.scrollBy({ left: dir * (w + 24), behavior: 'smooth' });
  };

  const avg = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1);

  return (
    <section className="py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, type: 'spring', stiffness: 120, damping: 16 }} className="text-center mb-10">
          <p className="text-[var(--gold)] text-xs tracking-[0.3em] uppercase mb-4">Témoignages</p>
          <h2 className="section-heading">Ce Que Disent Nos Clients</h2>
          <GoldDivider />
          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="google-badge">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{avg}</span>
              <StarRating rating={Math.round(parseFloat(avg))} />
              <span>({REVIEWS.length} avis)</span>
            </div>
          </div>
        </motion.div>

        <div className="relative">
          {canLeft && (
            <button onClick={() => scroll(-1)} className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-[var(--gold)] items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--black)] transition-all" style={{ background: 'var(--bg-primary)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
          )}
          {canRight && (
            <button onClick={() => scroll(1)} className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-[var(--gold)] items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--black)] transition-all" style={{ background: 'var(--bg-primary)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          )}

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
          >
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring', stiffness: 150, damping: 18 }}
                className="review-card snap-start flex-shrink-0 w-[85vw] sm:w-[340px] md:w-[360px]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="review-avatar">{review.avatar}</div>
                  <div>
                    <div className="font-semibold text-sm tracking-wide" style={{ color: 'var(--text-primary)' }}>{review.name}</div>
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{review.date}</div>
                  </div>
                </div>
                <StarRating rating={review.rating} />
                <p className="text-sm leading-relaxed mt-3" style={{ color: 'var(--text-secondary)' }}>
                  {review.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {REVIEWS.map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full" style={{ background: 'var(--border-subtle)' }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <ThreeHero />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--black)]/30 via-transparent to-[var(--black)] z-[1]" />

        <div className="relative z-10 text-center px-4 max-w-3xl">
          <motion.div
            initial={{ scale: 0.3, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 120, damping: 12 }}
            className="mb-6"
          >
            <Logo size={160} className="mx-auto" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 180, damping: 18 }}
            className="text-[var(--gold)] text-xs sm:text-sm tracking-[0.3em] uppercase mb-3"
          >
            {BUSINESS.subtitle}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 100, damping: 14 }}
            className="font-display text-4xl sm:text-5xl md:text-7xl font-light tracking-[0.06em] uppercase leading-tight shimmer-gold"
          >
            {BUSINESS.shortName}
          </motion.h1>

          <motion.div initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
            <GoldDivider />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, type: 'spring', stiffness: 150, damping: 18 }}
            className="text-[var(--silver)] text-sm sm:text-base tracking-wider mt-4 mb-8 max-w-md mx-auto leading-relaxed"
          >
            {BUSINESS.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, type: 'spring', stiffness: 150, damping: 16 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/reservations" className="btn-gold-filled">Réserver une Table</Link>
            <Link to="/menu" className="btn-gold">Voir le Menu</Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-5 h-8 border border-[var(--gold)]/40 rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-[var(--gold)] rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Quick About */}
      <section className="py-20 md:py-28 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, type: 'spring', stiffness: 120, damping: 16 }}>
            <p className="text-[var(--gold)] text-xs tracking-[0.3em] uppercase mb-4">Bienvenue</p>
            <h2 className="section-heading">Une Expérience Premium</h2>
            <GoldDivider />
            <p className="section-subheading mt-6">
              Challenge Resto Lounge allie une cuisine exquise à une ambiance électrisante.
              Des cocktails signatures aux dîners gastronomiques, chaque instant est perfectionné.
            </p>
            <Link to="/about" className="btn-gold mt-8 inline-block">Découvrir Notre Histoire</Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-t border-b border-[var(--gold)]/10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <CounterItem end={500} label="Clients Satisfaits par Semaine" />
          <CounterItem end={120} label="Créations Culinaires" />
          <CounterItem end={50} label="Recettes de Cocktails" />
          <CounterItem end={15} label="Équipe d'Experts" />
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection />

      {/* CTA */}
      <section className="py-20 md:py-28 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, type: 'spring', stiffness: 120, damping: 16 }}>
            <p className="text-[var(--gold)] text-xs tracking-[0.3em] uppercase mb-4">Expérience</p>
            <h2 className="section-heading">Prêt pour le Challenge ?</h2>
            <GoldDivider />
            <p className="section-subheading mt-6 mb-8">
              Réservez votre table et découvrez pourquoi Challenge Resto Lounge est la destination de référence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/reservations" className="btn-gold-filled">Réserver Maintenant</Link>
              <Link to="/contact" className="btn-gold">Nous Contacter</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
