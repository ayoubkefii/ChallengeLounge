import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import * as THREE from 'three';
import logoSrc from './img/38208.png';

const globalCSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html {
    scroll-behavior: smooth;
    scrollbar-width: thin;
    scrollbar-color: #c9a84c #1a1a1f;
  }
  html::-webkit-scrollbar { width: 6px; }
  html::-webkit-scrollbar-track { background: #1a1a1f; }
  html::-webkit-scrollbar-thumb { background: #c9a84c; border-radius: 3px; }
  body {
    font-family: 'Jost', sans-serif;
    background: #0d0d10;
    color: #f0ece4;
    overflow-x: hidden;
  }
  @media (min-width: 769px) {
    body { cursor: none; }
  }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 0 20px rgba(201,168,76,0.3), 0 0 60px rgba(201,168,76,0.1); }
    50% { box-shadow: 0 0 30px rgba(201,168,76,0.6), 0 0 80px rgba(201,168,76,0.25); }
  }
  ::selection { background: rgba(201,168,76,0.3); color: #f0ece4; }
`;

const NAV_LINKS = ['Home', 'About', 'Menu', 'Atmosphere', 'Contact'];

const MENU_DATA = {
  Starters: [
    { name: 'Truffle Deviled Eggs', desc: 'Black truffle, aged parmesan, micro herbs', price: '28 DT' },
    { name: 'Seared Tuna Tataki', desc: 'Sesame crust, ponzu gel, pickled ginger', price: '35 DT' },
    { name: 'Burrata Royale', desc: 'Heirloom tomatoes, basil oil, balsamic pearls', price: '32 DT' },
    { name: 'Lobster Bisque', desc: 'Cognac cream, chive oil, gold leaf', price: '38 DT' },
    { name: 'Wagyu Carpaccio', desc: 'Truffle aioli, capers, rocket, parmesan shavings', price: '42 DT' },
    { name: 'Foie Gras Terrine', desc: 'Fig compote, brioche toast, port reduction', price: '45 DT' },
  ],
  'Main Course': [
    { name: 'Grilled Wagyu Ribeye', desc: 'Bone marrow butter, roasted garlic, truffle jus', price: '120 DT' },
    { name: 'Pan-Seared Sea Bass', desc: 'Saffron risotto, beurre blanc, asparagus', price: '85 DT' },
    { name: 'Lamb Rack Provencal', desc: 'Herb crust, ratatouille, rosemary jus', price: '95 DT' },
    { name: 'Lobster Thermidor', desc: 'Gruyere gratin, drawn butter, seasonal greens', price: '110 DT' },
    { name: "Duck Breast a l'Orange", desc: 'Confit leg croquette, blood orange, endive', price: '88 DT' },
    { name: 'Black Truffle Risotto', desc: 'Arborio rice, porcini, aged parmesan, truffle oil', price: '75 DT' },
  ],
  Cocktails: [
    { name: 'The Golden Challenge', desc: 'Aged whiskey, honey, gold flakes, smoked oak', price: '38 DT' },
    { name: 'Midnight Velvet', desc: 'Activated charcoal gin, elderflower, prosecco', price: '35 DT' },
    { name: 'Ruby Ember', desc: 'Mezcal, blood orange, chili syrup, lime', price: '32 DT' },
    { name: 'Silver Moon', desc: 'Vodka, coconut cream, butterfly pea, lychee', price: '34 DT' },
    { name: 'Noir Espresso', desc: 'Coffee liqueur, vanilla vodka, espresso, cream', price: '30 DT' },
    { name: 'Rose Garden Spritz', desc: 'Rose gin, prosecco, elderflower tonic, petals', price: '33 DT' },
  ],
  Desserts: [
    { name: 'Molten Gold Fondant', desc: 'Dark chocolate, salted caramel core, vanilla cream', price: '32 DT' },
    { name: 'Pistachio Creme Brulee', desc: 'Tahitian vanilla, caramelized sugar, pistachios', price: '28 DT' },
    { name: 'Passion Fruit Pavlova', desc: 'Crisp meringue, chantilly cream, tropical coulis', price: '30 DT' },
    { name: 'Tiramisu Royale', desc: 'Mascarpone mousse, espresso, cocoa, amaretto', price: '29 DT' },
    { name: 'Saffron Panna Cotta', desc: 'Cardamom, rose water, crushed pistachios', price: '27 DT' },
    { name: 'Tarte Tatin', desc: 'Caramelized apple, puff pastry, cinnamon gelato', price: '31 DT' },
  ],
};

const ATMOSPHERE_ITEMS = [
  { label: 'The Grand Lounge', gradient: 'linear-gradient(135deg, #1a1a1f 0%, #2a2520 50%, #1a1610 100%)' },
  { label: 'Private Dining', gradient: 'linear-gradient(135deg, #0d0d10 0%, #1f1a12 50%, #2a2015 100%)' },
  { label: 'The Bar', gradient: 'linear-gradient(135deg, #1a1815 0%, #2a2218 50%, #1a1a1f 100%)' },
  { label: 'Rooftop Terrace', gradient: 'linear-gradient(135deg, #15171a 0%, #1a1915 50%, #252018 100%)' },
  { label: 'Live Nights', gradient: 'linear-gradient(135deg, #1a1510 0%, #252015 50%, #1a1a1f 100%)' },
  { label: 'VIP Suite', gradient: 'linear-gradient(135deg, #0d0d10 0%, #201a12 50%, #2a2218 100%)' },
];

/* ════════════════════════════════════════════════════════════════
   CUSTOM CURSOR (desktop only)
   ════════════════════════════════════════════════════════════════ */
function CustomCursor() {
  const pos = useRef({ x: 0, y: 0 });
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 769);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    let raf;
    let ringX = 0, ringY = 0;
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px';
        dotRef.current.style.top = e.clientY + 'px';
      }
    };
    const animate = () => {
      ringX += (pos.current.x - ringX) * 0.12;
      ringY += (pos.current.y - ringY) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ringX + 'px';
        ringRef.current.style.top = ringY + 'px';
      }
      raf = requestAnimationFrame(animate);
    };
    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(animate);
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); };
  }, [isMobile]);

  if (isMobile) return null;
  return (
    <>
      <div ref={dotRef} style={{ position:'fixed',top:0,left:0,width:8,height:8,background:'#c9a84c',borderRadius:'50%',pointerEvents:'none',zIndex:9999,transform:'translate(-50%,-50%)',boxShadow:'0 0 12px rgba(201,168,76,0.6)' }} />
      <div ref={ringRef} style={{ position:'fixed',top:0,left:0,width:36,height:36,border:'1.5px solid rgba(201,168,76,0.4)',borderRadius:'50%',pointerEvents:'none',zIndex:9998,transform:'translate(-50%,-50%)' }} />
    </>
  );
}

/* ════════════════════════════════════════════════════════════════
   LOGO COMPONENT — uses actual PNG
   ════════════════════════════════════════════════════════════════ */
function Logo({ size = 40, className = '' }) {
  return <img src={logoSrc} alt="Challenge Resto Lounge" width={size} height={size} className={`object-contain ${className}`} style={{ filter: 'drop-shadow(0 0 8px rgba(201,168,76,0.3))' }} />;
}

/* ════════════════════════════════════════════════════════════════
   GOLD DIVIDER
   ════════════════════════════════════════════════════════════════ */
function GoldDivider() {
  return (
    <svg width="200" height="20" viewBox="0 0 200 20" className="mx-auto my-6">
      <line x1="0" y1="10" x2="80" y2="10" stroke="#c9a84c" strokeWidth="0.5" />
      <polygon points="100,2 108,10 100,18 92,10" fill="none" stroke="#c9a84c" strokeWidth="1" />
      <circle cx="100" cy="10" r="2" fill="#c9a84c" />
      <line x1="120" y1="10" x2="200" y2="10" stroke="#c9a84c" strokeWidth="0.5" />
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════
   COUNTER
   ════════════════════════════════════════════════════════════════ */
function Counter({ target, suffix = '', label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center">
      <div className="font-display text-3xl sm:text-4xl md:text-5xl text-brand-gold font-semibold">{count}{suffix}</div>
      <div className="font-body text-xs sm:text-sm text-brand-silver mt-2 tracking-widest uppercase">{label}</div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════════
   SOCIAL ICONS
   ════════════════════════════════════════════════════════════════ */
function InstagramIcon() {
  return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>);
}
function FacebookIcon() {
  return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>);
}
function TikTokIcon() {
  return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/></svg>);
}

/* ════════════════════════════════════════════════════════════════
   PRELOADER
   ════════════════════════════════════════════════════════════════ */
function Preloader({ onComplete }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 2200);
    const t2 = setTimeout(onComplete, 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onComplete]);

  return (
    <motion.div initial={{ opacity: 1 }} animate={{ opacity: done ? 0 : 1 }} transition={{ duration: 0.6 }}
      style={{ position:'fixed',inset:0,zIndex:10000,background:'#0d0d10',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:20 }}>
      <motion.img src={logoSrc} alt="" width={100} height={100}
        initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{ filter: 'drop-shadow(0 0 20px rgba(201,168,76,0.4))' }} />
      <motion.span
        style={{ fontFamily:'"Cormorant Garamond",serif', fontSize:16, letterSpacing:'0.35em', color:'#c9a84c', textTransform:'uppercase' }}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}>
        Resto Lounge
      </motion.span>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════════
   THREE.JS HERO BACKGROUND
   ════════════════════════════════════════════════════════════════ */
function ThreeHero() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const pCount = window.innerWidth < 768 ? 300 : 600;
    const positions = new Float32Array(pCount * 3);
    const colors = new Float32Array(pCount * 3);
    const gold = new THREE.Color(0xc9a84c);
    const silver = new THREE.Color(0xb0b8c1);
    for (let i = 0; i < pCount; i++) {
      positions[i*3]   = (Math.random()-0.5)*12;
      positions[i*3+1] = (Math.random()-0.5)*12;
      positions[i*3+2] = (Math.random()-0.5)*8;
      const c = Math.random() > 0.3 ? gold : silver;
      colors[i*3] = c.r; colors[i*3+1] = c.g; colors[i*3+2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    const cGeo = new THREE.OctahedronGeometry(1.2, 0);
    const cMat = new THREE.MeshBasicMaterial({ color: 0xc9a84c, wireframe: true, transparent: true, opacity: 0.15 });
    const crystal = new THREE.Mesh(cGeo, cMat);
    scene.add(crystal);
    const cGeo2 = new THREE.OctahedronGeometry(0.8, 0);
    const cMat2 = new THREE.MeshBasicMaterial({ color: 0xb0b8c1, wireframe: true, transparent: true, opacity: 0.1 });
    const crystal2 = new THREE.Mesh(cGeo2, cMat2);
    crystal2.rotation.z = Math.PI / 4;
    scene.add(crystal2);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      particles.rotation.y = t * 0.03; particles.rotation.x = t * 0.01;
      crystal.rotation.y = t * 0.15; crystal.rotation.x = t * 0.08;
      crystal2.rotation.y = -t * 0.12; crystal2.rotation.x = t * 0.1;
      const pos = geo.attributes.position.array;
      for (let i = 0; i < pCount; i++) pos[i*3+1] += Math.sin(t + i*0.01) * 0.0005;
      geo.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize); if(container.contains(renderer.domElement)) container.removeChild(renderer.domElement); renderer.dispose(); };
  }, []);

  return <div ref={mountRef} style={{ position:'absolute', inset:0, zIndex:0 }} />;
}

/* ════════════════════════════════════════════════════════════════
   NAVIGATION
   ════════════════════════════════════════════════════════════════ */
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const sects = NAV_LINKS.map(l => document.getElementById(l.toLowerCase()));
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1)); });
    }, { threshold: 0.3 });
    sects.forEach(s => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const go = (link) => { setMobileOpen(false); setActive(link); document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior:'smooth' }); };

  return (
    <motion.nav initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6, delay: 2.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-brand-black/80 backdrop-blur-xl border-b border-brand-gold/10' : 'bg-transparent'}`}
      style={{ fontFamily:'"Jost",sans-serif' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <a href="#home" onClick={e => { e.preventDefault(); go('Home'); }} className="flex items-center gap-2 sm:gap-3" aria-label="Home">
          <Logo size={36} />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg tracking-[0.2em] text-brand-gold font-semibold">CHALLENGE</span>
            <span className="font-body text-[9px] sm:text-[10px] tracking-[0.25em] text-brand-silver/60 uppercase">Resto Lounge</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={e => { e.preventDefault(); go(link); }}
              className={`text-sm tracking-[0.15em] uppercase transition-colors duration-300 ${active === link ? 'text-brand-gold' : 'text-brand-cream/70 hover:text-brand-gold'}`}>{link}</a>
          ))}
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden flex flex-col gap-1.5 p-3 -mr-2" aria-label="Toggle menu">
          <motion.span animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }} className="block w-6 h-0.5 bg-brand-gold origin-center" />
          <motion.span animate={{ opacity: mobileOpen ? 0 : 1 }} className="block w-6 h-0.5 bg-brand-gold" />
          <motion.span animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }} className="block w-6 h-0.5 bg-brand-gold origin-center" />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: '100dvh' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4 }}
            className="md:hidden fixed inset-0 top-0 bg-brand-black/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-0 overflow-hidden z-40">
            <div className="mb-10"><Logo size={64} /></div>
            {NAV_LINKS.map((link, i) => (
              <motion.a key={link} href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                onClick={e => { e.preventDefault(); go(link); }}
                className={`text-lg tracking-[0.25em] uppercase py-4 px-8 transition-colors ${active === link ? 'text-brand-gold' : 'text-brand-cream/70'}`}>
                {link}
              </motion.a>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-10 w-12 h-px bg-brand-gold/20" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ════════════════════════════════════════════════════════════════
   HERO SECTION
   ════════════════════════════════════════════════════════════════ */
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const headline = "WHERE EVERY NIGHT IS A CHALLENGE";

  return (
    <section id="home" ref={ref} className="relative h-[100dvh] flex items-center justify-center overflow-hidden" style={{ background:'#0d0d10' }}>
      <ThreeHero />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-black/30 to-brand-black z-[1]" />

      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-5 sm:px-6 max-w-4xl mx-auto">
        <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 3, duration: 0.8 }} className="mb-4 sm:mb-6 flex justify-center">
          <Logo size={72} className="sm:w-[90px] sm:h-[90px]" />
        </motion.div>

        <h1 className="font-display text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-wide leading-tight mb-4 sm:mb-6">
          {headline.split('').map((char, i) => (
            <motion.span key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.2 + i * 0.025, duration: 0.35 }}
              className="text-brand-cream inline-block" style={char === ' ' ? { width:'0.25em' } : {}}>
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 4.2, duration: 0.8 }}
          className="font-body text-brand-silver text-sm sm:text-base md:text-lg lg:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto" style={{ lineHeight: 1.8 }}>
          An exclusive dining and lounge experience where sophistication meets the thrill of the night.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 4.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
          <motion.a href="#menu" onClick={e => { e.preventDefault(); document.getElementById('menu')?.scrollIntoView({ behavior:'smooth' }); }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(201,168,76,0.4)' }} whileTap={{ scale: 0.97 }}
            className="px-6 sm:px-8 py-3.5 sm:py-4 bg-brand-gold text-brand-black font-body font-semibold text-sm tracking-[0.15em] uppercase text-center">
            Explore Menu
          </motion.a>
          <motion.a href="#reservations" onClick={e => { e.preventDefault(); document.getElementById('reservations')?.scrollIntoView({ behavior:'smooth' }); }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            className="px-6 sm:px-8 py-3.5 sm:py-4 border border-brand-gold/50 text-brand-gold font-body font-semibold text-sm tracking-[0.15em] uppercase text-center transition-colors hover:border-brand-gold">
            Reserve a Table
          </motion.a>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-5 h-8 sm:w-6 sm:h-10 border border-brand-gold/40 rounded-full flex justify-center pt-1.5 sm:pt-2">
          <motion.div className="w-1 h-1.5 sm:h-2 bg-brand-gold rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   ABOUT SECTION
   ════════════════════════════════════════════════════════════════ */
function AboutSection() {
  return (
    <section id="about" className="relative py-16 sm:py-24 md:py-36 px-5 sm:px-6" style={{ background:'#0d0d10' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <div className="mb-6 sm:mb-8">
              {['Our', 'Story'].map((word, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                  className="font-display text-3xl sm:text-4xl md:text-6xl text-brand-gold font-semibold tracking-[0.15em] uppercase inline-block mr-3 sm:mr-4">{word}</motion.span>
              ))}
            </div>
            <GoldDivider />
            <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.7 }}
              className="font-body text-brand-cream/80 text-sm sm:text-base md:text-lg mb-5 sm:mb-6" style={{ lineHeight: 1.8 }}>
              Born from a passion for the extraordinary, Challenge Resto Lounge emerged as a sanctuary for those who seek more than a meal — they seek an experience. Nestled in the heart of the city, our space blends contemporary elegance with timeless sophistication.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.7 }}
              className="font-body text-brand-cream/70 text-sm sm:text-base md:text-lg mb-10 sm:mb-12" style={{ lineHeight: 1.8 }}>
              Every detail, from our hand-crafted cocktails to our curated ambiance, is designed to challenge the ordinary and elevate your night into something unforgettable. This is not just dining — this is an invitation to indulge.
            </motion.p>
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <Counter target={5} suffix="+" label="Years of Excellence" />
              <Counter target={200} suffix="+" label="Signature Dishes" />
              <Counter target={10000} suffix="+" label="Nights Hosted" />
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}
            className="relative mt-8 md:mt-0">
            <div className="aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] rounded-sm relative overflow-hidden"
              style={{ background:'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(13,13,16,1) 40%, rgba(201,168,76,0.05) 100%)', border:'1px solid rgba(201,168,76,0.15)', boxShadow:'0 0 80px rgba(201,168,76,0.08), inset 0 0 80px rgba(201,168,76,0.03)' }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <Logo size={140} className="opacity-80" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1/3" style={{ background:'linear-gradient(to top, rgba(201,168,76,0.06), transparent)' }} />
              <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8">
                <div className="font-display text-brand-gold/30 text-4xl sm:text-6xl italic">CRL</div>
              </div>
            </div>
            <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-full h-full border border-brand-gold/10 rounded-sm -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   MENU SECTION
   ════════════════════════════════════════════════════════════════ */
function MenuSection() {
  const tabs = Object.keys(MENU_DATA);
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <section id="menu" className="relative py-16 sm:py-24 md:py-36 px-5 sm:px-6" style={{ background:'#1a1a1f' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl text-brand-gold font-semibold tracking-[0.2em] uppercase mb-4">The Menu</h2>
          <GoldDivider />
          <p className="font-body text-brand-silver text-sm sm:text-base mt-4">Crafted with passion, served with pride</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          {tabs.map(tab => (
            <motion.button key={tab} onClick={() => setActiveTab(tab)} whileTap={{ scale: 0.97 }}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.15em] uppercase font-body transition-all duration-300 ${
                activeTab === tab ? 'bg-brand-gold text-brand-black font-semibold' : 'border border-brand-gold/30 text-brand-gold/70 hover:border-brand-gold hover:text-brand-gold'}`}>
              {tab}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {MENU_DATA[activeTab].map((item, i) => (
              <motion.div key={item.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07, duration: 0.4 }}
                whileHover={{ y: -4, boxShadow: '0 0 30px rgba(201,168,76,0.15)', borderColor: 'rgba(201,168,76,0.4)' }}
                className="p-5 sm:p-6 border border-brand-gold/10 transition-all duration-300" style={{ background:'rgba(13,13,16,0.6)' }}>
                <div className="flex justify-between items-start mb-2 sm:mb-3">
                  <h3 className="font-display text-lg sm:text-xl text-brand-cream font-semibold">{item.name}</h3>
                  <span className="font-display text-brand-gold italic text-base sm:text-lg ml-3 whitespace-nowrap">{item.price}</span>
                </div>
                <p className="font-body text-brand-silver/70 text-xs sm:text-sm" style={{ lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   ATMOSPHERE SECTION
   ════════════════════════════════════════════════════════════════ */
function AtmosphereSection() {
  return (
    <section id="atmosphere" className="relative py-16 sm:py-24 md:py-36 px-5 sm:px-6" style={{ background:'#0d0d10' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl text-brand-gold font-semibold tracking-[0.2em] uppercase mb-4">The Experience</h2>
          <GoldDivider />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {ATMOSPHERE_ITEMS.map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }} whileHover={{ scale: 1.02 }}
              style={{ background: item.gradient, border:'1px solid rgba(201,168,76,0.08)' }}
              className={`relative overflow-hidden group h-[200px] sm:h-[260px] ${i % 3 === 0 ? 'lg:h-[320px]' : 'lg:h-[260px]'}`}>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.07]"><Logo size={50} /></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
                <div className="w-8 h-0.5 bg-brand-gold mb-2 sm:mb-3 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <h3 className="font-display text-base sm:text-xl text-brand-cream font-semibold tracking-wide">{item.label}</h3>
              </div>
              <div className="absolute inset-0 border border-brand-gold/0 group-hover:border-brand-gold/20 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   RESERVATIONS SECTION
   ════════════════════════════════════════════════════════════════ */
function ReservationsSection() {
  return (
    <section id="reservations" className="relative py-16 sm:py-24 md:py-36 px-5 sm:px-6 overflow-hidden">
      <div className="absolute inset-0" style={{ background:'radial-gradient(ellipse at center, rgba(201,168,76,0.06) 0%, rgba(13,13,16,1) 70%)' }} />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-6xl text-brand-gold font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-4">Reserve Your Night</h2>
        <GoldDivider />
        <p className="font-body text-brand-cream/70 text-sm sm:text-base md:text-lg mb-8 sm:mb-12 mt-4 sm:mt-6 px-2" style={{ lineHeight: 1.8 }}>
          Every evening at Challenge is crafted to perfection. Secure your table and prepare for an unforgettable experience.
        </p>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mb-8 sm:mb-10">
          <a href="tel:+21612345678" className="font-display text-2xl sm:text-3xl md:text-5xl text-brand-gold font-semibold tracking-wider hover:text-brand-cream transition-colors duration-300">
            +216 12 345 678
          </a>
        </motion.div>
        <motion.a href="tel:+21612345678" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
          className="inline-block px-8 sm:px-10 py-4 sm:py-5 bg-brand-gold text-brand-black font-body font-semibold text-sm tracking-[0.2em] uppercase"
          style={{ animation: 'pulseGlow 2.5s ease-in-out infinite' }}>
          Call to Reserve
        </motion.a>
      </motion.div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   CONTACT SECTION
   ════════════════════════════════════════════════════════════════ */
function ContactSection() {
  const socials = [
    { Icon: InstagramIcon, label: 'Instagram' },
    { Icon: FacebookIcon, label: 'Facebook' },
    { Icon: TikTokIcon, label: 'TikTok' },
  ];

  return (
    <section id="contact" className="relative py-16 sm:py-24 md:py-36 px-5 sm:px-6" style={{ background:'#1a1a1f' }}>
      <div className="max-w-5xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl text-brand-gold font-semibold tracking-[0.2em] uppercase mb-4">Find Us</h2>
          <GoldDivider />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-8 sm:mt-10 mb-10 sm:mb-12">
          <p className="font-body text-brand-cream/60 text-xs sm:text-sm tracking-[0.15em] uppercase mb-3">Call Us Anytime</p>
          <a href="tel:+21612345678" className="font-display text-xl sm:text-2xl md:text-3xl text-brand-gold font-semibold tracking-wider hover:text-brand-cream transition-colors">+216 12 345 678</a>
        </motion.div>

        <div className="w-16 h-px bg-brand-gold/30 mx-auto mb-10 sm:mb-12" />

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="flex justify-center gap-6 sm:gap-8">
          {socials.map(({ Icon, label }) => (
            <motion.a key={label} href="#" aria-label={label}
              whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.95 }}
              className="text-brand-silver/60 hover:text-brand-gold transition-colors duration-300 p-3 sm:p-4"
              style={{ filter: 'drop-shadow(0 0 0px transparent)' }}
              onMouseEnter={e => e.currentTarget.style.filter = 'drop-shadow(0 0 12px rgba(201,168,76,0.5))'}
              onMouseLeave={e => e.currentTarget.style.filter = 'drop-shadow(0 0 0px transparent)'}>
              <Icon />
            </motion.a>
          ))}
        </motion.div>

        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-10 sm:mt-12">
          <div className="w-8 sm:w-12 h-px bg-brand-gold/20" />
          <span className="font-body text-brand-silver/40 text-[10px] sm:text-xs tracking-[0.2em] uppercase">Follow the Night</span>
          <div className="w-8 sm:w-12 h-px bg-brand-gold/20" />
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   FOOTER
   ════════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="py-10 sm:py-12 px-5 sm:px-6 border-t border-brand-gold/10" style={{ background:'#0a0a0d' }}>
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
          <Logo size={28} />
          <span className="font-display text-base sm:text-lg tracking-[0.2em] text-brand-gold font-semibold">CHALLENGE</span>
        </div>
        <p className="font-body text-brand-silver/40 text-xs sm:text-sm mb-3 sm:mb-4 tracking-wider">Where Every Night Is a Challenge</p>
        <div className="w-12 h-px bg-brand-gold/15 mx-auto mb-3 sm:mb-4" />
        <p className="font-body text-brand-silver/30 text-[10px] sm:text-xs tracking-wider">&copy; 2025 Challenge Resto Lounge. All rights reserved.</p>
      </div>
    </footer>
  );
}

/* ════════════════════════════════════════════════════════════════
   MAIN APP
   ════════════════════════════════════════════════════════════════ */
function App() {
  const [loaded, setLoaded] = useState(false);
  const handleLoaded = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = globalCSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <>
      <AnimatePresence>{!loaded && <Preloader onComplete={handleLoaded} />}</AnimatePresence>
      <CustomCursor />
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <AtmosphereSection />
        <ReservationsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
