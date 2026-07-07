// client/src/components/Header.jsx
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Sun, Moon } from 'react-feather'; // using feather icons via CDN? We'll import as SVG components if installed; fallback to emoji.

const Header = () => {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const toggleTheme = () => setDark((prev) => !prev);

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'active' : ''}`;

  return (
    <header className="site-header">
      <nav className="nav-container">
        <div className="logo">Hotel Dream</div>
        <ul className="nav-list">
          <li><NavLink to="/" className={linkClass}>Home</NavLink></li>
          <li><NavLink to="/rooms" className={linkClass}>Rooms</NavLink></li>
          <li><NavLink to="/gallery" className={linkClass}>Gallery</NavLink></li>
          <li><NavLink to="/about" className={linkClass}>About</NavLink></li>
          <li><NavLink to="/contact" className={linkClass}>Contact</NavLink></li>
          <li><NavLink to="/booking"  className={linkClass}>Booking</NavLink></li>
          <li><NavLink to="/delivery" className={linkClass}>🛵 Delivery</NavLink></li>
        </ul>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
          {dark ? '🌙' : '☀️'}
        </button>
      </nav>
    </header>
  );
};

export default Header;
