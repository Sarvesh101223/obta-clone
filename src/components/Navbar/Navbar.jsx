"use client";
import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className='navbar'>
      <div className="navbar-wrapper container">
        <img className='logo' src="/assets/images/logo.svg" alt="Logo" />

        <button
          className={`hamburger-menu ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#" onClick={closeMenu}>About OBTA</a></li>
          <li><a href="#" onClick={closeMenu}>Pricing Plans</a></li>
          <li><a href="#" onClick={closeMenu}>Our Services</a></li>
          <li><a href="#" onClick={closeMenu}>Industries We Serve</a></li>
          <li><a href="#" onClick={closeMenu}>Blog & Insights</a></li>
          <li><a href="#" onClick={closeMenu}>FAQ</a></li>
        </ul>

        <div className={`nav-btns ${isMenuOpen ? 'active' : ''}`}>
          <button className="btn contact-btn" onClick={closeMenu}>
            <span className="btn-text">Contact Us</span>
            <div className="arrow">
              <img src="/assets/images/arrow.svg" alt="Arrow" />
            </div>
          </button>


          <button className='btn hover-btn' onClick={closeMenu}>
            <span>Book a Demo</span>
          </button>
        </div>

        {isMenuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
      </div>
    </div>
  )
}

export default Navbar;
