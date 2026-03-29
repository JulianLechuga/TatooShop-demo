import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo">
          <span className="brand-font">INKED</span>
          <span className="brand-font accent-text">&BOLD</span>
        </div>
        
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Inicio</a></li>
          <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Servicios</a></li>
          <li><a href="#gallery" onClick={() => setIsMenuOpen(false)}>Galería</a></li>
          <li><a href="#artists" onClick={() => setIsMenuOpen(false)}>Artistas</a></li>
          <li><a href="#contact" className="nav-cta" onClick={() => setIsMenuOpen(false)}>Reservar</a></li>
        </ul>

        <div className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className={isMenuOpen ? 'open' : ''}></span>
          <span className={isMenuOpen ? 'open' : ''}></span>
          <span className={isMenuOpen ? 'open' : ''}></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
