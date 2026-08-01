// client/src/pages/Rooms.jsx
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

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

const allRooms = [
  {
    img: s6, name: 'Classic Room', category: 'Standard',
    price: 'ETB 5,500', beds: '1 Queen Bed', guests: 2, size: '28 m²',
    features: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Bar'],
    desc: 'Our Classic Room is thoughtfully designed for comfort and functionality. Ideal for solo travellers or couples on a city break.',
  },
  {
    img: s7, name: 'Superior Room', category: 'Standard',
    price: 'ETB 8,200', beds: '2 Twin Beds', guests: 2, size: '32 m²',
    features: ['Free Wi-Fi', 'City View', 'Complimentary Breakfast', 'Smart TV'],
    desc: 'Elevated standard of comfort with panoramic city views and a curated welcome basket on arrival.',
  },
  {
    img: s8, name: 'Deluxe Suite', category: 'Suite',
    price: 'ETB 14,500', beds: '1 King Bed', guests: 2, size: '48 m²',
    features: ['Ocean View Balcony', 'Jacuzzi', 'Butler Service', 'Lounge Area'],
    desc: 'Our Deluxe Suite features a private balcony overlooking the ocean, a deep-soak jacuzzi and round-the-clock butler service.',
  },
  {
    img: s9, name: 'Executive Suite', category: 'Suite',
    price: 'ETB 22,000', beds: '1 King Bed', guests: 2, size: '65 m²',
    features: ['Private Lounge', 'Premium Minibar', 'Espresso Machine', 'Concierge'],
    desc: 'Designed for the discerning business traveller — a private lounge, high-speed fibre and dedicated concierge await.',
  },
  {
    img: s10, name: 'Family Suite', category: 'Family',
    price: 'ETB 18,000', beds: '2 Queen Beds', guests: 4, size: '72 m²',
    features: ['2 Bedrooms', 'Kitchenette', 'Kids Amenities', 'Living Room'],
    desc: "Spacious two-bedroom suite with a separate living area, kitchenette, and dedicated kids' amenities. Perfect for families.",
  },
  {
    img: s11, name: 'Penthouse Suite', category: 'Suite',
    price: 'ETB 38,000', beds: '1 Emperor Bed', guests: 2, size: '120 m²',
    features: ['Private Pool', 'Panoramic Views', '24/7 Butler', 'Private Dining'],
    desc: 'Our crown jewel. Perched on the top floor with a private infinity pool, 360° views and a fully dedicated personal butler.',
  },
  {
    img: s12, name: 'Garden Room', category: 'Standard',
    price: 'ETB 6,400', beds: '1 Queen Bed', guests: 2, size: '30 m²',
    features: ['Garden View', 'Rain Shower', 'Balcony', 'Nespresso Machine'],
    desc: 'Wake up to lush green garden views and step onto your private balcony for morning coffee surrounded by nature.',
  },
  {
    img: s13, name: 'Pool Suite', category: 'Suite',
    price: 'ETB 24,500', beds: '1 King Bed', guests: 2, size: '80 m²',
    features: ['Private Plunge Pool', 'Outdoor Terrace', 'Butler Service', 'Bar'],
    desc: 'Dive straight from your suite into your very own plunge pool. An outdoor terrace and personal bar complete the experience.',
  },
  {
    img: s14, name: 'Honeymoon Suite', category: 'Suite',
    price: 'ETB 20,500', beds: '1 King Bed', guests: 2, size: '58 m²',
    features: ['Rose Petal Setup', 'Champagne', 'Couples Spa', 'Ocean View'],
    desc: "Celebrate love in style with rose petal turndown service, Champagne on arrival, and a complimentary couples' spa session.",
  },
  {
    img: s15, name: 'Business Studio', category: 'Standard',
    price: 'ETB 9,300', beds: '1 King Bed', guests: 1, size: '35 m²',
    features: ['Work Desk', 'Fast Wi-Fi', 'Meeting Room Access', 'Airport Transfer'],
    desc: 'Everything the modern professional needs — ergonomic workspace, ultra-fast internet and seamless airport transfer.',
  },
  {
    img: s16, name: 'Junior Suite', category: 'Suite',
    price: 'ETB 12,200', beds: '1 King Bed', guests: 2, size: '42 m²',
    features: ['Sitting Area', 'Walk-in Closet', 'Rain Shower', 'Minibar'],
    desc: 'A taste of suite living at an accessible price — a generous sitting area, walk-in closet and rainfall shower.',
  },
  {
    img: s17, name: 'Presidential Suite', category: 'Suite',
    price: 'ETB 52,000', beds: '2 King Beds', guests: 4, size: '200 m²',
    features: ['Full Floor', 'Private Chef', 'Cinema Room', 'Infinity Pool'],
    desc: 'The ultimate in luxury. An entire private floor with your own chef, cinema room, infinity pool and unrivalled city skyline views.',
  },
];

const categories = ['All', 'Standard', 'Suite', 'Family'];

const Rooms = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? allRooms : allRooms.filter(r => r.category === active);

  return (
    <>
      <Helmet>
        <title>Hemen Hotel – Rooms & Suites</title>
        <meta name="description" content="Browse our full range of luxury rooms and suites. From cosy classic rooms to our stunning penthouse." />
      </Helmet>

      {/* Page hero */}
      <div className="page-hero" style={{ backgroundImage: `url(${s8})` }}>
        <div className="page-hero-overlay flex-center">
          <span className="section-tag">Accommodations</span>
          <h1>Rooms & Suites</h1>
          <p>Find the perfect space for your perfect stay</p>
        </div>
      </div>

      <section className="section">
        <div className="container">

          {/* Filter tabs */}
          <div className="filter-tabs">
            {categories.map(c => (
              <button
                key={c}
                className={`filter-btn ${active === c ? 'active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="rooms-list">
            {filtered.map((r, i) => (
              <motion.div
                key={r.name}
                className="room-detail-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <img src={r.img} alt={r.name} className="room-detail-img" />
                <div className="room-detail-info">
                  <div className="room-detail-top">
                    <span className="room-category-badge">{r.category}</span>
                    <span className="room-price-tag">{r.price}<small>/night</small></span>
                  </div>
                  <h2>{r.name}</h2>
                  <p className="room-desc">{r.desc}</p>
                  <div className="room-meta">
                    <span>🛏 {r.beds}</span>
                    <span>👥 {r.guests} Guests</span>
                    <span>📐 {r.size}</span>
                  </div>
                  <ul className="room-features">
                    {r.features.map(f => <li key={f}>✓ {f}</li>)}
                  </ul>
                  <Link to="/booking" className="btn-primary">Book This Room</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Rooms;
