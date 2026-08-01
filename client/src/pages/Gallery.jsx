// client/src/pages/Gallery.jsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

import s2   from '../assets/Screenshot (2).png';
import s3   from '../assets/Screenshot (3).png';
import s4   from '../assets/Screenshot (4).png';
import s5   from '../assets/Screenshot (5).png';
import s6   from '../assets/Screenshot (6).png';
import s7   from '../assets/Screenshot (7).png';
import s8   from '../assets/Screenshot (8).png';
import s9   from '../assets/Screenshot (9).png';
import s10  from '../assets/Screenshot (10).png';
import s11  from '../assets/Screenshot (11).png';
import s12  from '../assets/Screenshot (12).png';
import s13  from '../assets/Screenshot (13).png';
import s14  from '../assets/Screenshot (14).png';
import s15  from '../assets/Screenshot (15).png';
import s16  from '../assets/Screenshot (16).png';
import s17  from '../assets/Screenshot (17).png';
import s18  from '../assets/Screenshot (18).png';
import s19  from '../assets/Screenshot (19).png';
import s20  from '../assets/Screenshot (20).png';
import s21  from '../assets/Screenshot (21).png';
import s22  from '../assets/Screenshot (22).png';
import s23  from '../assets/Screenshot (23).png';
import s24  from '../assets/Screenshot (24).png';
import s25  from '../assets/Screenshot (25).png';
import s26  from '../assets/Screenshot (26).png';
import s27  from '../assets/Screenshot (27).png';
import s28  from '../assets/Screenshot (28).png';
import s29  from '../assets/Screenshot (29).png';
import sofa   from '../assets/ssofa.png';
import table  from '../assets/table.png';
import table2 from '../assets/table2.png';
import orange from '../assets/orange.png';
import piza   from '../assets/piza.png';
import piza1  from '../assets/piza1.png';
import hero   from '../assets/hero.png';
import s4alt  from '../assets/Screenshot (4)(1).png';

// ── Photo catalogue ──────────────────────────────────────────────────────────
// size: 'wide' = 2 cols, 'tall' = 2 rows, 'big' = 2×2, '' = 1×1
const ALL = [
  { src: hero,   cat: 'Exterior', label: 'Grand Entrance',     size: 'wide' },
  { src: s8,     cat: 'Rooms',    label: 'Deluxe Suite',       size: 'tall' },
  { src: s22,    cat: 'Exterior', label: 'Hotel Grounds',      size: ''     },
  { src: s2,     cat: 'Rooms',    label: 'Room View I',        size: ''     },
  { src: s11,    cat: 'Rooms',    label: 'Penthouse Suite',    size: 'big'  },
  { src: table,  cat: 'Dining',   label: 'Fine Dining',        size: ''     },
  { src: s18,    cat: 'Dining',   label: 'Restaurant',         size: ''     },
  { src: s4,     cat: 'Lobby',    label: 'Main Lobby',         size: 'wide' },
  { src: piza,   cat: 'Dining',   label: 'Doro Wat Kitchen',   size: ''     },
  { src: s3,     cat: 'Rooms',    label: 'Room View II',       size: ''     },
  { src: s17,    cat: 'Rooms',    label: 'Presidential Suite', size: 'wide' },
  { src: orange, cat: 'Dining',   label: 'Fresh Juices',       size: ''     },
  { src: s25,    cat: 'Dining',   label: 'Private Dining',     size: 'tall' },
  { src: s20,    cat: 'Lobby',    label: 'Reception',          size: ''     },
  { src: s9,     cat: 'Rooms',    label: 'Executive Suite',    size: ''     },
  { src: s29,    cat: 'Exterior', label: 'Night View',         size: ''     },
  { src: s14,    cat: 'Rooms',    label: 'Honeymoon Suite',    size: 'wide' },
  { src: sofa,   cat: 'Lobby',    label: 'Lounge Area',        size: ''     },
  { src: s27,    cat: 'Exterior', label: 'Hotel Gardens',      size: ''     },
  { src: s12,    cat: 'Rooms',    label: 'Garden Room',        size: ''     },
  { src: table2, cat: 'Dining',   label: 'Intimate Dining',    size: 'tall' },
  { src: s23,    cat: 'Exterior', label: 'Hotel Facade',       size: ''     },
  { src: s6,     cat: 'Rooms',    label: 'Classic Room',       size: ''     },
  { src: piza1,  cat: 'Dining',   label: 'Ethiopian Bistro',   size: ''     },
  { src: s10,    cat: 'Rooms',    label: 'Family Suite',       size: 'wide' },
  { src: s26,    cat: 'Exterior', label: 'Hotel Grounds II',   size: ''     },
  { src: s19,    cat: 'Dining',   label: 'Dining Area',        size: ''     },
  { src: s28,    cat: 'Lobby',    label: 'Lobby Lounge',       size: 'big'  },
  { src: s7,     cat: 'Rooms',    label: 'Superior Room',      size: ''     },
  { src: s21,    cat: 'Exterior', label: 'Hotel Entrance',     size: ''     },
  { src: s13,    cat: 'Rooms',    label: 'Pool Suite',         size: ''     },
  { src: s24,    cat: 'Exterior', label: 'Hotel Views',        size: ''     },
  { src: s4alt,  cat: 'Lobby',    label: 'Lobby Interior',     size: ''     },
  { src: s5,     cat: 'Rooms',    label: 'Room Detail',        size: ''     },
  { src: s15,    cat: 'Rooms',    label: 'Business Studio',    size: ''     },
  { src: s16,    cat: 'Rooms',    label: 'Junior Suite',       size: ''     },
];

const CATS = ['All', 'Rooms', 'Dining', 'Exterior', 'Lobby'];
const ICONS = { All: '✦', Rooms: '🛏', Dining: '🍽', Exterior: '🏨', Lobby: '🌟' };

const lbVariants = {
  enter: d => ({ opacity: 0, x: d > 0 ? 80 : -80, scale: 0.96, filter: 'blur(4px)' }),
  center: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: d => ({ opacity: 0, x: d > 0 ? -80 : 80, scale: 0.96, filter: 'blur(4px)', transition: { duration: 0.3 } }),
};

// Magnetic cursor hook for cards
function useMagnet(strength = 0.35) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });

  const onMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width  / 2) * strength);
    y.set((e.clientY - r.top  - r.height / 2) * strength);
  }, [x, y, strength]);

  const onLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);
  return { sx, sy, onMove, onLeave };
}

// Single gallery card
function GalCard({ photo, index, onClick }) {
  const { sx, sy, onMove, onLeave } = useMagnet(0.18);
  return (
    <motion.div
      className={`gc gc--${photo.size || 'normal'}`}
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.5), ease: [0.22, 1, 0.36, 1] }}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      whileHover={{ zIndex: 3 }}
    >
      <div className="gc-inner">
        <img src={photo.src} alt={photo.label} loading="lazy" />
        <div className="gc-shine" />
        <div className="gc-overlay">
          <div className="gc-overlay-content">
            <span className="gc-cat-tag">{photo.cat}</span>
            <h3>{photo.label}</h3>
            <div className="gc-view-hint">
              <span className="gc-plus">+</span>
              <span>View full</span>
            </div>
          </div>
        </div>
        <div className="gc-border-glow" />
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [cat, setCat]         = useState('All');
  const [lb, setLb]           = useState(null);
  const [dir, setDir]         = useState(1);
  const heroRef               = useRef(null);

  const photos = cat === 'All' ? ALL : ALL.filter(p => p.cat === cat);

  const { scrollY } = useScroll();
  const heroY   = useTransform(scrollY, [0, 600], [0, 180]);
  const heroOp  = useTransform(scrollY, [0, 400], [1, 0]);

  const go = useCallback((delta) => {
    setDir(delta);
    setLb(i => ((i + delta) + photos.length) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    if (lb === null) return;
    const fn = e => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft')  go(-1);
      if (e.key === 'Escape')     setLb(null);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [lb, go]);

  useEffect(() => {
    document.body.style.overflow = lb !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lb]);

  return (
    <>
      <Helmet>
        <title>Hemen Hotel — Gallery</title>
        <meta name="description" content="An immersive visual journey through Hemen Hotel — rooms, dining, exteriors and more." />
      </Helmet>

      {/* ══════════════ CINEMATIC HERO ══════════════ */}
      <div className="gh" ref={heroRef}>
        <motion.div className="gh-bg" style={{ backgroundImage: `url(${s22})`, y: heroY }} />
        <div className="gh-grain" />
        <motion.div className="gh-vignette" style={{ opacity: heroOp }} />

        <motion.div className="gh-content" style={{ opacity: heroOp }}>
          <motion.div className="gh-eyebrow"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}>
            <span className="gh-rule" />
            <span>Visual Journey</span>
            <span className="gh-rule" />
          </motion.div>

          <motion.h1 className="gh-title"
            initial={{ opacity: 0, y: 60, letterSpacing: '0.15em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '-0.03em' }}
            transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
            Our<br /><em>Gallery</em>
          </motion.h1>

          <motion.p className="gh-sub"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}>
            {ALL.length} curated moments from the Hemen experience
          </motion.p>

          <motion.div className="gh-scroll-hint"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}>
            <div className="gh-mouse"><div className="gh-wheel" /></div>
            <span>Scroll to explore</span>
          </motion.div>
        </motion.div>

        {/* preview ribbon */}
        <div className="gh-ribbon">
          {[hero, s8, s11, s17, s28, piza, s22, s14].map((src, i) => (
            <motion.div key={i} className="gh-ribbon-item"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.07, duration: 0.5 }}>
              <img src={src} alt="" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ══════════════ STICKY FILTER ══════════════ */}
      <div className="gf-bar">
        <div className="gf-inner">
          <div className="gf-pills">
            {CATS.map(c => (
              <motion.button key={c}
                className={`gf-pill ${cat === c ? 'gf-pill--active' : ''}`}
                onClick={() => setCat(c)}
                whileHover={{ y: -2 }} whileTap={{ scale: 0.94 }}>
                <span>{ICONS[c]}</span>
                <span>{c}</span>
                {cat === c && <motion.div className="gf-pill-bg" layoutId="gf-active" />}
              </motion.button>
            ))}
          </div>
          <motion.span
            key={cat}
            className="gf-count"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {photos.length} photos
          </motion.span>
        </div>
      </div>

      {/* ══════════════ BENTO GRID ══════════════ */}
      <section className="gg-section">
        <div className="gg-wrap">
          <AnimatePresence mode="popLayout">
            {photos.map((p, i) => (
              <GalCard key={p.src} photo={p} index={i} onClick={() => { setDir(1); setLb(i); }} />
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ══════════════ LIGHTBOX ══════════════ */}
      <AnimatePresence>
        {lb !== null && (
          <motion.div className="glb"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            onClick={() => setLb(null)}>

            {/* cinematic blurred bg */}
            <AnimatePresence mode="sync">
              <motion.div key={`bg-${lb}`} className="glb-bg"
                style={{ backgroundImage: `url(${photos[lb].src})` }}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }} />
            </AnimatePresence>
            <div className="glb-overlay" />

            {/* top bar */}
            <div className="glb-topbar">
              <div className="glb-counter">
                <span className="glb-n">{lb + 1}</span>
                <span className="glb-slash">/</span>
                <span className="glb-total">{photos.length}</span>
              </div>
              <div className="glb-cat-pill">{photos[lb].cat}</div>
              <motion.button className="glb-close"
                onClick={() => setLb(null)}
                whileHover={{ rotate: 90, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </motion.button>
            </div>

            {/* image */}
            <div className="glb-stage" onClick={e => e.stopPropagation()}>
              <AnimatePresence custom={dir} mode="popLayout">
                <motion.img
                  key={lb}
                  src={photos[lb].src}
                  alt={photos[lb].label}
                  className="glb-img"
                  custom={dir}
                  variants={lbVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.15}
                  onDragEnd={(_, i) => { if (i.offset.x < -50) go(1); else if (i.offset.x > 50) go(-1); }}
                />
              </AnimatePresence>
            </div>

            {/* caption */}
            <motion.div className="glb-caption"
              key={`cap-${lb}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}>
              <h3>{photos[lb].label}</h3>
              <p>{photos[lb].cat} · {lb + 1} of {photos.length}</p>
            </motion.div>

            {/* nav */}
            <button className="glb-nav glb-nav--l"
              onClick={e => { e.stopPropagation(); go(-1); }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="glb-nav glb-nav--r"
              onClick={e => { e.stopPropagation(); go(1); }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* thumb strip */}
            <div className="glb-thumbs" onClick={e => e.stopPropagation()}>
              {photos.map((p, i) => (
                <motion.button key={p.src}
                  className={`glb-thumb ${i === lb ? 'glb-thumb--active' : ''}`}
                  onClick={() => { setDir(i > lb ? 1 : -1); setLb(i); }}
                  whileHover={{ y: -3, scale: 1.06 }}>
                  <img src={p.src} alt={p.label} loading="lazy" />
                  {i === lb && <motion.div className="glb-thumb-ring" layoutId="lb-ring" />}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
