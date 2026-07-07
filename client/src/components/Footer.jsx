// client/src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-content">
      <div className="footer-brand">
        <span className="logo">Hemen Hotel</span>
        <p>
          Luxury redefined. From world-class rooms to award-winning dining,
          every moment at Hemen is crafted for you.
        </p>
      </div>

      <div className="footer-col">
        <h4>Explore</h4>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/rooms">Rooms & Suites</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/about">About Us</Link></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>Services</h4>
        <ul>
          <li><Link to="/booking">Book a Room</Link></li>
          <li><Link to="/delivery">Food Delivery</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
          <li><a href="#">Events & Weddings</a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="#">📍 12 Luxury Blvd, Accra</a></li>
          <li><a href="tel:+233300001234">📞 +233 30 000 1234</a></li>
          <li><a href="mailto:hello@hemenhotel.com">✉️ hello@hemenhotel.com</a></li>
          <li><a href="#">🕐 Open 24 / 7</a></li>
        </ul>
      </div>
    </div>

    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} Hemen Hotel. All rights reserved.</span>
      <span>Designed with ✨ by the Hemen team</span>
    </div>
  </footer>
);

export default Footer;
