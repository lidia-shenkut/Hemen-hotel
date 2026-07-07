// client/src/pages/Contact.jsx
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

import s29 from '../assets/Screenshot (29).png';

const Contact = () => {
  const [form, setForm]   = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent]   = useState(false);
  const [error, setError] = useState('');

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in name, email and message.');
      return;
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSent(true);
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch {
      setError('Could not reach the server. Please try again later.');
    }
  };

  return (
    <>
      <Helmet>
        <title>Hemen Hotel – Contact Us</title>
        <meta name="description" content="Get in touch with Hemen Hotel. We'd love to hear from you." />
      </Helmet>

      <div className="page-hero" style={{ backgroundImage: `url(${s29})` }}>
        <div className="page-hero-overlay flex-center">
          <span className="section-tag">We're Here</span>
          <h1>Contact Us</h1>
          <p>Reach out — we respond within 2 hours</p>
        </div>
      </div>

      <section className="section">
        <div className="container contact-layout">

          {/* Info column */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            <h2>Let's Talk</h2>
            <p>Whether you have a reservation query, a special request, or just want to say hello — we're always happy to hear from you.</p>

            <div className="contact-block">
              <span className="contact-icon">📍</span>
              <div>
                <strong>Address</strong>
                <p>12 Luxury Boulevard, Accra, Ghana</p>
              </div>
            </div>
            <div className="contact-block">
              <span className="contact-icon">📞</span>
              <div>
                <strong>Phone</strong>
                <p>+233 30 000 1234</p>
                <p>+233 24 000 5678 (WhatsApp)</p>
              </div>
            </div>
            <div className="contact-block">
              <span className="contact-icon">✉️</span>
              <div>
                <strong>Email</strong>
                <p>hello@hemenhotel.com</p>
                <p>reservations@hemenhotel.com</p>
              </div>
            </div>
            <div className="contact-block">
              <span className="contact-icon">🕐</span>
              <div>
                <strong>Reception Hours</strong>
                <p>Open 24 / 7 — We never close</p>
              </div>
            </div>

            <div className="social-links">
              <a href="#" aria-label="Instagram">📸 Instagram</a>
              <a href="#" aria-label="Facebook">👍 Facebook</a>
              <a href="#" aria-label="Twitter">🐦 Twitter</a>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }}
          >
            {sent ? (
              <div className="form-success">
                <span className="success-icon">✅</span>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will get back to you within 2 hours.</p>
                <button className="btn-primary" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit} noValidate>
                <h2>Send a Message</h2>
                {error && <p className="form-error">{error}</p>}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input id="name" name="name" type="text" placeholder="John Doe" value={form.name} onChange={handle} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" placeholder="john@email.com" value={form.email} onChange={handle} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input id="phone" name="phone" type="tel" placeholder="+233 00 000 0000" value={form.phone} onChange={handle} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <select id="subject" name="subject" value={form.subject} onChange={handle}>
                      <option value="">Select a topic</option>
                      <option value="reservation">Reservation Enquiry</option>
                      <option value="events">Events & Weddings</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" rows={5} placeholder="How can we help you?" value={form.message} onChange={handle} required />
                </div>
                <button type="submit" className="btn-primary btn-full">Send Message</button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Contact;
