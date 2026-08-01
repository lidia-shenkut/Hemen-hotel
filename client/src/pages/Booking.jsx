// client/src/pages/Booking.jsx
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

import s8  from '../assets/Screenshot (8).png';
import s11 from '../assets/Screenshot (11).png';
import s14 from '../assets/Screenshot (14).png';
import s10 from '../assets/Screenshot (10).png';
import s17 from '../assets/Screenshot (17).png';
import s9  from '../assets/Screenshot (9).png';

const roomOptions = [
  { value: 'classic',      label: 'Classic Room — ETB 5,500/night' },
  { value: 'superior',     label: 'Superior Room — ETB 8,200/night' },
  { value: 'deluxe',       label: 'Deluxe Suite — ETB 14,500/night' },
  { value: 'executive',    label: 'Executive Suite — ETB 22,000/night' },
  { value: 'family',       label: 'Family Suite — ETB 18,000/night' },
  { value: 'penthouse',    label: 'Penthouse Suite — ETB 38,000/night' },
  { value: 'honeymoon',    label: 'Honeymoon Suite — ETB 20,500/night' },
  { value: 'presidential', label: 'Presidential Suite — ETB 52,000/night' },
];

const perks = [
  { icon: '🍳', text: 'Complimentary breakfast for 2' },
  { icon: '🚗', text: 'Free airport transfer' },
  { icon: '🕐', text: 'Flexible late checkout' },
  { icon: '🎁', text: 'Welcome gift on arrival' },
  { icon: '🔒', text: 'Free cancellation up to 48 hrs' },
  { icon: '💳', text: 'Best rate guarantee' },
];

const featuredRooms = [
  { img: s8,  name: 'Deluxe Suite',    price: 'ETB 14,500' },
  { img: s11, name: 'Penthouse Suite', price: 'ETB 38,000' },
  { img: s14, name: 'Honeymoon Suite', price: 'ETB 20,500' },
  { img: s10, name: 'Family Suite',    price: 'ETB 18,000' },
  { img: s17, name: 'Presidential',    price: 'ETB 52,000' },
  { img: s9,  name: 'Executive Suite', price: 'ETB 22,000' },
];

const Booking = () => {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    checkIn: '', checkOut: '', guests: '1', room: '',
    requests: '',
  });
  const [sent, setSent]   = useState(false);
  const [error, setError] = useState('');

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const nights = () => {
    if (!form.checkIn || !form.checkOut) return 0;
    const diff = new Date(form.checkOut) - new Date(form.checkIn);
    return Math.max(0, Math.round(diff / 86400000));
  };

  const submit = async e => {
    e.preventDefault();
    setError('');
    const { firstName, lastName, email, checkIn, checkOut, room } = form;
    if (!firstName || !lastName || !email || !checkIn || !checkOut || !room) {
      setError('Please fill in all required fields.');
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Check-out date must be after check-in date.');
      return;
    }
    try {
      const res = await fetch('/api/rooms/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSent(true);
      } else {
        setError('Booking failed. Please try again or call us directly.');
      }
    } catch {
      setError('Could not reach the server. Please call +251 11 000 1234 to book.');
    }
  };

  const n = nights();

  return (
    <>
      <Helmet>
        <title>Hemen Hotel – Book Your Stay</title>
        <meta name="description" content="Book your luxury stay at Hemen Hotel. Best rate guarantee, free cancellation and exclusive perks." />
      </Helmet>

      <div className="page-hero" style={{ backgroundImage: `url(${s11})` }}>
        <div className="page-hero-overlay flex-center">
          <span className="section-tag">Reserve Your Room</span>
          <h1>Book Your Stay</h1>
          <p>Direct booking perks · Best rate guaranteed · Free cancellation</p>
        </div>
      </div>

      {/* Perks bar */}
      <div className="perks-bar">
        {perks.map(p => (
          <div key={p.text} className="perk-item">
            <span>{p.icon}</span>
            <span>{p.text}</span>
          </div>
        ))}
      </div>

      <section className="section">
        <div className="container booking-layout">

          {/* Form */}
          <motion.div
            className="booking-form-wrap"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            {sent ? (
              <div className="form-success">
                <span className="success-icon">🎉</span>
                <h3>Booking Request Received!</h3>
                <p>
                  Thank you, <strong>{form.firstName}</strong>! We've received your reservation
                  request and will send a confirmation to <strong>{form.email}</strong> within 30 minutes.
                </p>
                <p>For immediate assistance, call us at <strong>+251 11 000 1234</strong>.</p>
                <button className="btn-primary" onClick={() => setSent(false)}>Make Another Booking</button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={submit} noValidate>
                <h2>Reservation Details</h2>
                {error && <p className="form-error">{error}</p>}

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <input id="firstName" name="firstName" type="text" placeholder="John" value={form.firstName} onChange={handle} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name *</label>
                    <input id="lastName" name="lastName" type="text" placeholder="Doe" value={form.lastName} onChange={handle} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="bemail">Email Address *</label>
                    <input id="bemail" name="email" type="email" placeholder="john@email.com" value={form.email} onChange={handle} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="bphone">Phone Number</label>
                    <input id="bphone" name="phone" type="tel" placeholder="+251 91 000 0000" value={form.phone} onChange={handle} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="checkIn">Check-In Date *</label>
                    <input id="checkIn" name="checkIn" type="date" value={form.checkIn} onChange={handle} min={new Date().toISOString().split('T')[0]} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="checkOut">Check-Out Date *</label>
                    <input id="checkOut" name="checkOut" type="date" value={form.checkOut} onChange={handle} min={form.checkIn || new Date().toISOString().split('T')[0]} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="guests">Number of Guests</label>
                    <select id="guests" name="guests" value={form.guests} onChange={handle}>
                      {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="room">Room Type *</label>
                    <select id="room" name="room" value={form.room} onChange={handle} required>
                      <option value="">Select a room</option>
                      {roomOptions.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                    </select>
                  </div>
                </div>

                {n > 0 && (
                  <div className="nights-badge">
                    🌙 {n} night{n > 1 ? 's' : ''} selected
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="requests">Special Requests</label>
                  <textarea id="requests" name="requests" rows={4} placeholder="e.g. anniversary setup, dietary requirements, early check-in..." value={form.requests} onChange={handle} />
                </div>

                <button type="submit" className="btn-primary btn-full btn-large">Confirm Reservation</button>
                <p className="form-note">🔒 Secure booking · No credit card required · Free cancellation within 48 hrs</p>
              </form>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="booking-sidebar"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3>Popular Choices</h3>
            <div className="booking-room-previews">
              {featuredRooms.map(r => (
                <div key={r.name} className="booking-room-thumb">
                  <img src={r.img} alt={r.name} />
                  <div>
                    <strong>{r.name}</strong>
                    <span>{r.price}/night</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="booking-contact-box">
              <h4>Need Help Booking?</h4>
              <p>Our reservations team is available 24/7.</p>
              <p>📞 <strong>+251 11 000 1234</strong></p>
              <p>✉️ <strong>reservations@hemenhotel.com</strong></p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Booking;
