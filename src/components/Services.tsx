import React from 'react';
import './Services.css';

const services = [
  { title: 'Tatuajes Personalizados', description: 'Diseñamos piezas únicas que cuentan tu historia.', icon: '🖋️' },
  { title: 'Blackwork & Geometría', description: 'Especialistas en líneas sólidas y patrones complejos.', icon: '📐' },
  { title: 'Color Realista', description: 'Arte vibrante que cobra vida en tu piel.', icon: '🎨' },
  { title: 'Piercing Profesional', description: 'Perforaciones seguras con joyería de alta gama.', icon: '💎' },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="services section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="animate-fade-in">Nuestros <span className="accent-text">Servicios</span></h2>
          <p>Ofrecemos lo mejor en arte corporal con estándares de higiene hospitalarios.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
