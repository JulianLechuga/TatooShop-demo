import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          <span className="brand-font">INKED</span>
          <span className="brand-font accent-text">&BOLD</span>
        </div>
        <p>&copy; 2026 Inked & Bold Tattoo Studio. Todos los derechos reservados.</p>
        <div className="footer-social">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">X (Twitter)</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
