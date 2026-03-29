import React from 'react';
import './Hero.css';
import heroImg from '../assets/images/hero.png';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h1 className="animate-fade-in">
          Tu piel, <br />
          nuestro <span className="accent-text">lienzo.</span>
        </h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Arte eterno, precisión inigualable. El mejor estudio de tatuajes para plasmar tu historia.
        </p>
        <div className="hero-btns animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <a href="#contact" className="btn-primary">Reserva Ahora</a>
          <a href="#gallery" className="btn-secondary">Ver Portafolio</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
