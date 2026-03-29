import React from 'react';
import './Gallery.css';
import tattoo1 from '../assets/images/tattoo1.png';
import tattoo2 from '../assets/images/tattoo2.png';

const Gallery: React.FC = () => {
  const images = [tattoo1, tattoo2, tattoo1, tattoo2, tattoo1, tattoo2]; // Repeating for demo
  
  return (
    <section id="gallery" className="gallery section-padding">
      <div className="container">
        <div className="section-header">
          <h2>Nuestro <span className="accent-text">Portafolio</span></h2>
          <p>Echa un vistazo a nuestros trabajos más recientes.</p>
        </div>
        <div className="gallery-grid">
          {images.map((img, index) => (
            <div key={index} className="gallery-item animate-fade-in">
              <img src={img} alt={`Tattoo ${index + 1}`} />
              <div className="gallery-overlay">
                <span>Ver Detalle</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
