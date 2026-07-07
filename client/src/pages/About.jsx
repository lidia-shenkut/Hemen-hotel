// client/src/pages/About.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import s20  from '../assets/Screenshot (20).png';
import s21  from '../assets/Screenshot (21).png';
import s23  from '../assets/Screenshot (23).png';
import s24  from '../assets/Screenshot (24).png';
import s26  from '../assets/Screenshot (26).png';
import s28  from '../assets/Screenshot (28).png';
import sofa from '../assets/ssofa.png';

const timeline = [
  { year: '2023', title: 'Grand Opening',      desc: 'Hemen Hotel opened its doors with 50 rooms and a bold vision to redefine luxury hospitality.' },
  { year: '2024', title: 'Restaurant Launch',  desc: 'Opened our flagship fine dining restaurant and all-day bistro to rave reviews from guests and critics.' },
  { year: '2025', title: 'Suites Collection',  desc: 'Unveiled our Penthouse and Presidential Suites, cementing our reputation as the city\'s finest hotel.' },
  { year: '2026', title: 'Rated #1',           desc: 'Voted the #1 luxury hotel in the region — just 3 years in and already at the top.' },
];

const team = [
  { name: 'Amara Osei',     role: 'General Manager',        img: s26 },
  { name: 'Luca Ferretti',  role: 'Executive Chef',         img: s20 },
  { name: 'Priya Nair',     role: 'Head of Concierge',      img: s21 },
  { name: 'James Owusu',    role: 'Spa & Wellness Director', img: s23 },
];

const values = [
  { icon: '🏆', title: 'Excellence',   desc: 'We pursue the highest standard in every detail, from linen thread count to staff training.' },
  { icon: '❤️', title: 'Warmth',       desc: 'Every guest is treated like family — we remember names, preferences, and stories.' },
  { icon: '🌿', title: 'Sustainability', desc: 'Luxury and responsibility go hand in hand. We are committed to a greener future.' },
  { icon: '✨', title: 'Innovation',   desc: 'We constantly evolve — embracing new ideas while honouring timeless elegance.' },
];

const About = () => (
  <>
    <Helmet>
      <title>Hemen Hotel – Our Story</title>
      <meta name="description" content="Learn about the history, team and values behind Hemen Hotel — 3 years of luxury hospitality." />
    </Helmet>

    <div className="page-hero" style={{ backgroundImage: `url(${s28})` }}>
      <div className="page-hero-overlay flex-center">
        <span className="section-tag">Our Story</span>
        <h1>About Hemen Hotel</h1>
        <p>3 years of passion, elegance, and unforgettable experiences</p>
      </div>
    </div>

    {/* Mission */}
    <section className="section">
      <div className="container two-col">
        <motion.div
          initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Our Mission</span>
          <h2>Creating Memories<br />That Last a Lifetime</h2>
          <p style={{ marginBottom: '1rem' }}>
            At Hemen Hotel, we believe luxury is not just about thread counts and marble
            floors — it's about the feeling you carry home long after you've checked out.
          </p>
          <p style={{ marginBottom: '1rem' }}>
            We opened in 2023 with a simple promise: give every guest an experience so
            extraordinary they'd never want to leave. Three years on, that promise still
            drives everything we do.
          </p>
          <p>
            Our team of over 100 hospitality professionals works tirelessly every day to
            ensure your stay exceeds every expectation.
          </p>
        </motion.div>
        <motion.div
          className="about-img-stack"
          initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }}
        >
          <img src={sofa} alt="Hotel lounge" className="about-img-main" />
          <img src={s24} alt="Spa treatment" className="about-img-float" />
        </motion.div>
      </div>
    </section>

    {/* Values */}
    <section className="section amenities-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What We Stand For</span>
          <h2>Our Core Values</h2>
        </div>
        <div className="values-grid">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              className="value-card"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="value-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Journey</span>
          <h2>3 Years of Excellence</h2>
        </div>
        <div className="timeline">
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="timeline-year">{t.year}</span>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="section amenities-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Leadership</span>
          <h2>Meet Our Team</h2>
          <p>The passionate people behind the Hemen experience</p>
        </div>
        <div className="team-grid">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              className="team-card"
              initial={{ opacity: 0, scale: 0.93 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <img src={m.img} alt={m.name} />
              <h3>{m.name}</h3>
              <span>{m.role}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="cta-banner">
      <div className="cta-banner-inner flex-center">
        <h2>Come Experience It Yourself</h2>
        <p>Words and pictures only tell half the story. The rest awaits you here.</p>
        <Link to="/booking" className="btn-primary btn-large">Book Your Stay</Link>
      </div>
    </section>
  </>
);

export default About;
