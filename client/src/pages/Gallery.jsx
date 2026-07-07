// client/src/pages/Gallery.jsx
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';

import s2  from '../assets/Screenshot (2).png';
import s3  from '../assets/Screenshot (3).png';
import s4  from '../assets/Screenshot (4).png';
import s5  from '../assets/Screenshot (5).png';
import s6  from '../assets/Screenshot (6).png';
import s7  from '../assets/Screenshot (7).png';
import s8  from '../assets/Screenshot (8).png';
import s9  from '../assets/Screenshot (9).png';
import s10 from '../assets/Screenshot (10).png';
import s11 from '../assets/Screenshot (11).png';
import s12 from '../assets/Screenshot (12).png';
import s13 from '../assets/Screenshot (13).png';
import s14 from '../assets/Screenshot (14).png';
import s15 from '../assets/Screenshot (15).png';
import s16 from '../assets/Screenshot (16).png';
import s17 from '../assets/Screenshot (17).png';
import s18 from '../assets/Screenshot (18).png';
import s19 from '../assets/Screenshot (19).png';
import s20 from '../assets/Screenshot (20).png';
import s21 from '../assets/Screenshot (21).png';
import s22 from '../assets/Screenshot (22).png';
import s23 from '../assets/Screenshot (23).png';
import s24 from '../assets/Screenshot (24).png';
import s25 from '../assets/Screenshot (25).png';
import s26 from '../assets/Screenshot (26).png';
import s27 from '../assets/Screenshot (27).png';
import s28 from '../assets/Screenshot (28).png';
import s29 from '../assets/Screenshot (29).png';
import sofa   from '../assets/ssofa.png';
import table  from '../assets/table.png';
import table2 from '../assets/table2.png';
import orange from '../assets/orange.png';
import piza   from '../assets/piza.png';
import piza1  from '../assets/piza1.png';
import hero   from '../assets/hero.png';
import s4alt  from '../assets/Screenshot (4)(1).png';

const allPhotos = [
  { src: hero,   category: 'Exterior',  alt: 'Hotel exterior' },
  { src: s2,     category: 'Rooms',     alt: 'Hotel room view 1' },
  { src: s3,     category: 'Rooms',     alt: 'Hotel room view 2' },
  { src: s4,     category: 'Lobby',     alt: 'Hotel lobby' },
  { src: s4alt,  category: 'Lobby',     alt: 'Hotel lobby interior' },
  { src: s5,     category: 'Rooms',     alt: 'Room detail' },
  { src: s6,     category: 'Rooms',     alt: 'Classic room' },
  { src: s7,     category: 'Rooms',     alt: 'Superior room' },
  { src: s8,     category: 'Rooms',     alt: 'Deluxe suite' },
  { src: s9,     category: 'Rooms',     alt: 'Executive suite' },
  { src: s10,    category: 'Rooms',     alt: 'Family suite' },
  { src: s11,    category: 'Rooms',     alt: 'Penthouse suite' },
  { src: s12,    category: 'Rooms',     alt: 'Garden room' },
  { src: s13,    category: 'Pool',      alt: 'Pool suite' },
  { src: s14,    category: 'Rooms',     alt: 'Honeymoon suite' },
  { src: s15,    category: 'Rooms',     alt: 'Business studio' },
  { src: s16,    category: 'Rooms',     alt: 'Junior suite' },
  { src: s17,    category: 'Rooms',     alt: 'Presidential suite' },
  { src: s18,    category: 'Dining',    alt: 'Hotel restaurant' },
  { src: s19,    category: 'Dining',    alt: 'Dining area' },
  { src: s20,    category: 'Lobby',     alt: 'Hotel reception' },
  { src: s21,    category: 'Exterior',  alt: 'Hotel entrance' },
  { src: s22,    category: 'Pool',      alt: 'Swimming pool' },
  { src: s23,    category: 'Spa',       alt: 'Spa facility' },
  { src: s24,    category: 'Spa',       alt: 'Wellness centre' },
  { src: s25,    category: 'Dining',    alt: 'Fine dining setup' },
  { src: s26,    category: 'Exterior',  alt: 'Hotel grounds' },
  { src: s27,    category: 'Pool',      alt: 'Pool area' },
  { src: s28,    category: 'Lobby',     alt: 'Lobby lounge' },
  { src: s29,    category: 'Exterior',  alt: 'Hotel night view' },
  { src: sofa,   category: 'Lobby',     alt: 'Lounge sofa' },
  { src: table,  category: 'Dining',    alt: 'Restaurant table' },
  { src: table2, category: 'Dining',    alt: 'Private dining table' },
  { src: orange, category: 'Dining',    alt: 'Fresh bar' },
  { src: piza,   category: 'Dining',    alt: 'Italian kitchen' },
  { src: piza1,  category: 'Dining',    alt: 'All-day bistro' },
];

const cats = ['All', 'Rooms', 'Exterior', 'Dining', 'Pool', 'Spa', 'Lobby'];

const Gallery = () => {
  const [active, setActive]   = useState('All');
  const [lightbox, setLightbox] = useState(null); // index into filtered

  const photos = active === 'All' ? allPhotos : allPhotos.filter(p => p.category === active);

  const prev = () => setLightbox(i => (i - 1 + photos.length) % photos.length);
  const next = () => setLightbox(i => (i + 1) % photos.length);

  // keyboard nav
  React.useEffect(() => {
    if (lightbox === null) return;
    const handler = e => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'Escape')     setLightbox(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, photos.length]);

  return (
    <>
      <Helmet>
        <title>Hemen Hotel – Photo Gallery</title>
        <meta name="description" content="Browse our gallery of stunning rooms, dining spaces, pool areas and more." />
      </Helmet>

      <div className="page-hero" style={{ backgroundImage: `url(${s22})` }}>
        <div className="page-hero-overlay flex-center">
          <span className="section-tag">Visual Tour</span>
          <h1>Our Gallery</h1>
          <p>A glimpse into the Hemen Hotel experience</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="filter-tabs">
            {cats.map(c => (
              <button
                key={c}
                className={`filter-btn ${active === c ? 'active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="gallery-grid">
            {photos.map((p, i) => (
              <motion.div
                key={p.src + p.category}
                className="gallery-item"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(i)}
              >
                <img src={p.src} alt={p.alt} loading="lazy" />
                <div className="gallery-overlay">
                  <span>{p.alt}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <button className="lightbox-prev" onClick={e => { e.stopPropagation(); prev(); }}>‹</button>
            <motion.img
              key={lightbox}
              src={photos[lightbox].src}
              alt={photos[lightbox].alt}
              className="lightbox-img"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              onClick={e => e.stopPropagation()}
            />
            <button className="lightbox-next" onClick={e => { e.stopPropagation(); next(); }}>›</button>
            <p className="lightbox-caption">{photos[lightbox].alt} &nbsp;({lightbox + 1}/{photos.length})</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
