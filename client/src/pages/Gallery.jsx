// client/src/pages/Gallery.jsx
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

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

// ── Photo data with size hints for masonry ──────────────────────────────────
// span: 1 = normal, 2 = tall/wide feature card
const allPhotos = [
  { src: hero,   cat: 'Exterior', label: 'Grand Entrance',       span: 2 },
  { src: s8,     cat: 'Rooms',    label: 'Deluxe Suite',          span: 2 },
  { src: s2,     cat: 'Rooms',    label: 'Room View I',           span: 1 },
  { src: s22,    cat: 'Exterior', label: 'Hotel Grounds',         span: 1 },
  { src: s11,    cat: 'Rooms',    label: 'Penthouse Suite',       span: 2 },
  { src: table,  cat: 'Dining',   label: 'Fine Dining Table',     span: 1 },
  { src: s18,    cat: 'Dining',   label: 'Restaurant',            span: 1 },
  { src: s4,     cat: 'Lobby',    label: 'Main Lobby',            span: 2 },
  { src: piza,   cat: 'Dining',   label: 'Italian Kitchen',       span: 1 },
  { src: s3,     cat: 'Rooms',    label: 'Room View II',          span: 1 },
  { src: s17,    cat: 'Rooms',    label: 'Presidential Suite',    span: 2 },
  { src: orange, cat: 'Dining',   label: 'Fresh Bar',             span: 1 },
  { src: s25,    cat: 'Dining',   label: 'Private Dining',        span: 1 },
  { src: s20,    cat: 'Lobby',    label: 'Reception',             span: 2 },
  { src: s9,     cat: 'Rooms',    label: 'Executive Suite',       span: 1 },
  { src: s29,    cat: 'Exterior', label: 'Night View',            span: 1 },
  { src: s14,    cat: 'Rooms',    label: 'Honeymoon Suite',       span: 2 },
  { src: sofa,   cat: 'Lobby',    label: 'Lounge Area',           span: 1 },
  { src: s27,    cat: 'Exterior', label: 'Hotel Gardens',         span: 1 },
  { src: s12,    cat: 'Rooms',    label: 'Garden Room',           span: 1 },
  { src: table2, cat: 'Dining',   label: 'Intimate Dining',       span: 1 },
  { src: s23,    cat: 'Exterior', label: 'Hotel Facade',          span: 2 },
  { src: s6,     cat: 'Rooms',    label: 'Classic Room',          span: 1 },
  { src: piza1,  cat: 'Dining',   label: 'All-Day Bistro',        span: 1 },
  { src: s10,    cat: 'Rooms',    label: 'Family Suite',          span: 2 },
  { src: s26,    cat: 'Exterior', label: 'Hotel Grounds II',      span: 1 },
  { src: s19,    cat: 'Dining',   label: 'Dining Area',           span: 1 },
  { src: s28,    cat: 'Lobby',    label: 'Lobby Lounge',          span: 2 },
  { src: s7,     cat: 'Rooms',    label: 'Superior Room',         span: 1 },
  { src: s21,    cat: 'Exterior', label: 'Hotel Entrance',        span: 1 },
  { src: s13,    cat: 'Rooms',    label: 'Pool Suite',            span: 1 },
  { src: s24,    cat: 'Exterior', label: 'Hotel Views',           span: 1 },
  { src: s4alt,  cat: 'Lobby',    label: 'Lobby Interior',        span: 1 },
  { src: s5,     cat: 'Rooms',    label: 'Room Detail',           span: 1 },
  { src: s15,    cat: 'Rooms',    label: 'Business Studio',       span: 1 },
  { src: s16,    cat: 'Rooms',    label: 'Junior Suite',          span: 1 },
];

const CATS = ['All', 'Rooms', 'Dining', 'Exterior', 'Lobby'];

const catIcons = { All: '✦', Rooms: '🛏', Dining: '🍽', Exterior: '🏨', Lobby: '🌟' };

// ── Lightbox direction variants ──────────────────────────────────────────────
const imgVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 120 : -120, scale: 0.94 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -120 : 120, scale: 0.94, transition: { duration: 0.3 } }),
};

export default function Gallery() {
  const [cat, setCat]           = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [direction, setDirection] = useState(1);
  const [loaded, setLoaded]     = useState({});
  const heroRef = useRef(null);

  const photos = cat === 'All' ? allPhotos : allPhotos.filter(p => p.cat === cat);

  // parallax on hero
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 160]);

  const openLightbox = (i) => { setDirection(1); setLightbox(i); };

  const navigate = useCallback((delta) => {
    setDirection(delta);
    setLightbox(i => ((i + delta) + photos.length) % photos.length);
  }, [photos.length]);

  // keyboard
  useEffect(() => {
    if (lightbox === null) return;
    const fn = (e) => {
      if (e.key === 'ArrowRight') navigate(1);
      if (e.key === 'ArrowLeft')  navigate(-1);
      if (e.key === 'Escape')     setLightbox(null);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [lightbox, navigate]);

  // lock body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  const markLoaded = (src) => setLoaded(prev => ({ ...prev, [src]: true }));

  return (
    <>
      <Helmet>
        <title>Hemen Hotel — Gallery</title>
        <meta name="description" content="An immersive visual journey through Hemen Hotel — rooms, dining, exteriors and more." />
      </Helmet>

      {/* ── CINEMATIC HERO ── */}
      <div className="gal-hero" ref={heroRef}>
        <motion.div
          className="gal-hero-bg"
          style={{ backgroundImage: `url(${s22})`, y: heroY }}
        />
        <div className="gal-hero-noise" />
        <div className="gal-hero-content">
          <motion.div
            className="gal-hero-eyebrow"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="gal-line" /><span>Visual Experience</span><span className="gal-line" />
          </motion.div>
          <motion.h1
            className="gal-hero-title"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Our<br /><em>Gallery</em>
          </motion.h1>
          <motion.p
            className="gal-hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {allPhotos.length} curated moments from the Hemen experience
          </motion.p>
          <motion.div
            className="gal-hero-scroll"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <span className="gal-scroll-dot" />
            <span>Scroll to explore</span>
          </motion.div>
        </div>
        {/* floating preview strip */}
        <div className="gal-hero-strip">
          {[s8, s11, s17, piza, s22].map((src, i) => (
            <motion.div
              key={src}
              className="gal-strip-thumb"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
            >
              <img src={src} alt="" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── FILTER BAR ── */}
      <div className="gal-filter-bar">
        <div className="gal-filter-inner">
          {CATS.map((c) => (
            <motion.button
              key={c}
              className={`gal-filter-btn ${cat === c ? 'active' : ''}`}
              onClick={() => setCat(c)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="gal-filter-icon">{catIcons[c]}</span>
              <span>{c}</span>
              {cat === c && (
                <motion.div className="gal-filter-pill" layoutId="pill" />
              )}
            </motion.button>
          ))}
          <span className="gal-filter-count">{photos.length} photos</span>
        </div>
      </div>

      {/* ── MASONRY GRID ── */}
      <section className="gal-section">
        <motion.div layout className="gal-masonry">
          <AnimatePresence mode="popLayout">
            {photos.map((p, i) => (
              <motion.div
                key={p.src}
                layout
                className={`gal-card ${p.span === 2 ? 'gal-card--feature' : ''}`}
                initial={{ opacity: 0, scale: 0.88, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.4), ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openLightbox(i)}
              >
                {/* shimmer while loading */}
                {!loaded[p.src] && <div className="gal-shimmer" />}

                <img
                  src={p.src}
                  alt={p.label}
                  loading="lazy"
                  onLoad={() => markLoaded(p.src)}
                  style={{ opacity: loaded[p.src] ? 1 : 0 }}
                />

                {/* hover overlay */}
                <div className="gal-card-overlay">
                  <div className="gal-card-overlay-inner">
                    <span className="gal-card-cat">{p.cat}</span>
                    <h3 className="gal-card-label">{p.label}</h3>
                    <span className="gal-card-zoom">⊕ View</span>
                  </div>
                </div>

                {/* corner accent */}
                <div className="gal-card-corner" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ── LIGHTBOX ── */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="gal-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            onClick={() => setLightbox(null)}
          >
            {/* blurred background */}
            <motion.div
              className="gal-lb-bg"
              style={{ backgroundImage: `url(${photos[lightbox].src})` }}
              key={`bg-${lightbox}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />

            {/* close */}
            <button className="gal-lb-close" onClick={() => setLightbox(null)} aria-label="Close">
              <span>✕</span>
            </button>

            {/* counter */}
            <div className="gal-lb-counter">
              <span>{lightbox + 1}</span>
              <span className="gal-lb-sep" />
              <span>{photos.length}</span>
            </div>

            {/* main image */}
            <div className="gal-lb-stage" onClick={e => e.stopPropagation()}>
              <AnimatePresence custom={direction} mode="popLayout">
                <motion.img
                  key={lightbox}
                  src={photos[lightbox].src}
                  alt={photos[lightbox].label}
                  className="gal-lb-img"
                  custom={direction}
                  variants={imgVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) navigate(1);
                    else if (info.offset.x > 60) navigate(-1);
                  }}
                />
              </AnimatePresence>
            </div>

            {/* caption */}
            <motion.div
              className="gal-lb-caption"
              key={`cap-${lightbox}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="gal-lb-cat">{photos[lightbox].cat}</span>
              <h3>{photos[lightbox].label}</h3>
            </motion.div>

            {/* nav arrows */}
            <button
              className="gal-lb-nav gal-lb-nav--prev"
              onClick={e => { e.stopPropagation(); navigate(-1); }}
              aria-label="Previous"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              className="gal-lb-nav gal-lb-nav--next"
              onClick={e => { e.stopPropagation(); navigate(1); }}
              aria-label="Next"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* thumbnail strip */}
            <div className="gal-lb-thumbs" onClick={e => e.stopPropagation()}>
              {photos.map((p, i) => (
                <motion.div
                  key={p.src}
                  className={`gal-lb-thumb ${i === lightbox ? 'active' : ''}`}
                  onClick={() => { setDirection(i > lightbox ? 1 : -1); setLightbox(i); }}
                  whileHover={{ scale: 1.08 }}
                >
                  <img src={p.src} alt={p.label} loading="lazy" />
                  {i === lightbox && <motion.div className="gal-lb-thumb-ring" layoutId="ring" />}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
