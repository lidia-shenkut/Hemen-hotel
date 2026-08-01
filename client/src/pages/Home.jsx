// client/src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

// Hero slideshow images
import hero from '../assets/hero.png';
import s2  from '../assets/Screenshot (2).png';
import s3  from '../assets/Screenshot (3).png';
import s4  from '../assets/Screenshot (4).png';
import s5  from '../assets/Screenshot (5).png';

// Feature / amenity images
import sofa   from '../assets/ssofa.png';
import table  from '../assets/table.png';
import table2 from '../assets/table2.png';
import orange from '../assets/orange.png';
import piza   from '../assets/piza.png';
import piza1  from '../assets/piza1.png';

// Room preview images
import s6  from '../assets/Screenshot (6).png';
import s7  from '../assets/Screenshot (7).png';
import s8  from '../assets/Screenshot (8).png';
import s9  from '../assets/Screenshot (9).png';
import s10 from '../assets/Screenshot (10).png';
import s11 from '../assets/Screenshot (11).png';

const heroSlides = [
  { src: hero, pos: 'center center' },
  { src: s2,   pos: 'center 30%'   },
  { src: s3,   pos: 'center 60%'   },
  { src: s4,   pos: '30% center'   },
  { src: s5,   pos: 'center top'   },
];

// Ken-Burns style: each slide alternates zoom-in vs zoom-out + slight pan
const slideVariants = {
  enter: (dir) => ({
    opacity: 0,
    scale: dir === 'in' ? 1.15 : 0.92,
    x:     dir === 'in' ? 0 : 40,
    filter: 'blur(8px) brightness(0.6)',
  }),
  center: {
    opacity: 1,
    scale: 1,
    x: 0,
    filter: 'blur(0px) brightness(1)',
    transition: { duration: 1.6, ease: [0.43, 0.13, 0.23, 0.96] },
  },
  exit: (dir) => ({
    opacity: 0,
    scale: dir === 'in' ? 0.92 : 1.1,
    x:     dir === 'in' ? -40 : 0,
    filter: 'blur(6px) brightness(0.5)',
    transition: { duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] },
  }),
};

const rooms = [
  { img: s6,  name: 'Deluxe Suite',    desc: 'Spacious suite with king bed, city view balcony and premium amenities.',  price: 'ETB 14,500/night' },
  { img: s7,  name: 'Superior Room',   desc: 'Elegant room with twin beds, city views and complimentary breakfast.',     price: 'ETB 8,200/night'  },
  { img: s8,  name: 'Executive Suite', desc: 'Top-floor executive suite with private lounge and butler service.',        price: 'ETB 22,000/night' },
  { img: s9,  name: 'Classic Room',    desc: 'Cosy, well-appointed room perfect for business or leisure travel.',        price: 'ETB 5,500/night'  },
  { img: s10, name: 'Family Suite',    desc: 'Two-bedroom suite with a separate living area, ideal for families.',       price: 'ETB 18,000/night' },
  { img: s11, name: 'Penthouse Suite', desc: 'Our finest suite: panoramic views, private pool and full concierge.',      price: 'ETB 38,000/night' },
];

const amenities = [
  { img: sofa,   title: 'Luxury Lounge',    desc: 'Unwind in our designer lounges with curated décor and ambient lighting.' },
  { img: table,  title: 'Fine Dining',      desc: 'World-class cuisine prepared by award-winning chefs every evening.' },
  { img: table2, title: 'Private Dining',   desc: 'Reserve an intimate table for two with personalised menu options.' },
  { img: orange, title: 'Fresh Bar',        desc: 'Freshly squeezed juices, smoothies and artisan cocktails all day.' },
  { img: piza,   title: 'Italian Kitchen',  desc: 'Authentic Neapolitan pizza and pasta crafted with imported ingredients.' },
  { img: piza1,  title: 'All-Day Bistro',   desc: 'Light bites, gourmet sandwiches and pastries available 24/7.' },
];

const stats = [
  { value: '50+',  label: 'Luxury Rooms' },
  { value: '98%',  label: 'Guest Satisfaction' },
  { value: '3',    label: 'Restaurants & Bars' },
  { value: '3yr',  label: 'Years of Excellence' },
];

const testimonials = [
  { name: 'Sarah M.',    quote: 'Absolutely breathtaking stay. The staff anticipated our every need. We will be back!' },
  { name: 'James K.',   quote: 'The penthouse suite blew my mind. Worth every penny — best hotel experience of my life.' },
  { name: 'Amina T.',   quote: 'From check-in to check-out, flawless service. The food was out of this world.' },
];

const Home = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [dir, setDir] = useState('in');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const tick = setInterval(() => setProgress(p => p + 1), 50);    // 0→100 in 5s
    const slide = setTimeout(() => {
      setDir(d => (d === 'in' ? 'out' : 'in'));
      setSlideIdx(i => (i + 1) % heroSlides.length);
    }, 5000);
    return () => { clearInterval(tick); clearTimeout(slide); };
  }, [slideIdx]);

  return (
    <>
      <Helmet>
        <title>Hemen Hotel – Luxury Stays & Unforgettable Experiences</title>
        <meta name="description" content="Hemen Hotel offers world-class luxury rooms, fine dining, and personalised service. Book your dream stay today." />
      </Helmet>

      {/* ── HERO ── */}
      <section className="hero-section">
        <AnimatePresence custom={dir} mode="sync">
          <motion.div
            key={slideIdx}
            className="hero-slide-bg"
            style={{ backgroundImage: `url(${heroSlides[slideIdx].src})`, backgroundPosition: heroSlides[slideIdx].pos }}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          />
        </AnimatePresence>

        {/* dark vignette overlay */}
        <div className="hero-vignette" />

        <div className="hero-overlay flex-center">
          <motion.span
            className="hero-tag"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            ★ Rated #1 Luxury Hotel 2026
          </motion.span>
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 40, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '-0.01em' }}
            transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Experience Luxury<br />Like Never Before
          </motion.h1>
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            World-class rooms · Award-winning dining · Personalised service
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
          >
            <Link to="/booking" className="btn-primary">Book Your Stay</Link>
            <Link to="/rooms"   className="btn-outline">Explore Rooms</Link>
          </motion.div>
        </div>

        {/* progress bar + dots */}
        <div className="hero-progress-bar">
          <div className="hero-progress-fill" style={{ width: `${Math.min(progress, 100)}%` }} />
        </div>
        <div className="slide-dots">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === slideIdx ? 'active' : ''}`}
              onClick={() => { setSlideIdx(i); setProgress(0); }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="stats-bar">
        {stats.map(s => (
          <div key={s.label} className="stat-item">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── INTRO ── */}
      <section className="section intro-section">
        <div className="container two-col">
          <motion.div
            className="intro-text"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-tag">Welcome to Hemen Hotel</span>
            <h2>Where Every Detail<br />Tells a Story</h2>
            <p>
              Nestled in the heart of the city, Hemen Hotel has been crafting unforgettable
              experiences since 2023. From the moment you step through our doors,
              you'll be immersed in elegance, warmth, and impeccable service.
            </p>
            <p>
              Whether you're here for a romantic getaway, a business trip, or a family
              holiday — we have a room, a table, and a memory waiting just for you.
            </p>
            <Link to="/about" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-block' }}>
              Our Story
            </Link>
          </motion.div>
          <motion.div
            className="intro-imgs"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <img src={s4} alt="Hotel interior" className="intro-img-main" />
            <img src={s5} alt="Hotel room" className="intro-img-sub" />
          </motion.div>
        </div>
      </section>

      {/* ── ROOMS ── */}
      <section className="section rooms-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Accommodations</span>
            <h2>Our Signature Rooms & Suites</h2>
            <p>From cosy classics to jaw-dropping penthouses — find your perfect escape.</p>
          </div>
          <div className="cards-grid">
            {rooms.map((r, i) => (
              <motion.div
                key={r.name}
                className="room-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="room-img-wrap">
                  <img src={r.img} alt={r.name} />
                  <span className="room-price">{r.price}</span>
                </div>
                <div className="room-info">
                  <h3>{r.name}</h3>
                  <p>{r.desc}</p>
                  <Link to="/booking" className="btn-sm">Book Now</Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/rooms" className="btn-primary">View All Rooms</Link>
          </div>
        </div>
      </section>

      {/* ── AMENITIES ── */}
      <section className="section amenities-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Amenities</span>
            <h2>Everything You Could Desire</h2>
            <p>World-class facilities designed to make your stay extraordinary.</p>
          </div>
          <div className="amenities-grid">
            {amenities.map((a, i) => (
              <motion.div
                key={a.title}
                className="amenity-card"
                initial={{ opacity: 0, scale: 0.93 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <img src={a.img} alt={a.title} />
                <div className="amenity-info">
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Guest Reviews</span>
            <h2>What Our Guests Say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="testimonial-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <p className="testimonial-quote">"{t.quote}"</p>
                <span className="testimonial-name">— {t.name}</span>
                <div className="stars">★★★★★</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DELIVERY TEASER ── */}
      <section className="section delivery-teaser-section">
        <div className="container">
          <div className="delivery-teaser">
            <motion.div
              className="delivery-teaser-text"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-tag">New — Order In</span>
              <h2>Hotel-Quality Food,<br />Delivered to Your Door</h2>
              <p>
                Can't make it in? Bring Hemen to you. Order from our full restaurant menu
                and enjoy the same award-winning dishes, prepared fresh and delivered hot.
              </p>
              <div className="delivery-badges">
                <span>🍕 Full Menu</span>
                <span>⚡ 30–45 min</span>
                <span>📍 City-wide delivery</span>
              </div>
              <Link to="/delivery" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-block' }}>
                Order Now
              </Link>
            </motion.div>
            <motion.div
              className="delivery-teaser-imgs"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <img src={piza}   alt="Pizza delivery" className="dtimg-1" />
              <img src={table}  alt="Fine dining"    className="dtimg-2" />
              <img src={orange} alt="Fresh drinks"   className="dtimg-3" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <motion.div
          className="cta-banner-inner flex-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Ready for an Unforgettable Stay?</h2>
          <p>Book directly with us and get complimentary breakfast + late checkout.</p>
          <Link to="/booking" className="btn-primary btn-large">Reserve Your Room</Link>
        </motion.div>
      </section>
    </>
  );
};

export default Home;
