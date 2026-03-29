import React from 'react';
import './Contact.css';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info animate-fade-in">
            <h2>Hablemos de tu <span className="accent-text">Próxima Pieza</span></h2>
            <p>Agenda tu cita o visítanos para una consulta gratuita.</p>
            
            <div className="info-item">
              <h4>Ubicación</h4>
              <p>Calle del Arte 123, Madrid, España</p>
            </div>
            
            <div className="info-item">
              <h4>Horario</h4>
              <p>Lun - Sáb: 11:00 AM - 8:00 PM</p>
            </div>
            
            <div className="info-item">
              <h4>Email</h4>
              <p>info@inkedandbold.com</p>
            </div>
          </div>

          <form className="contact-form animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="form-group">
              <input type="text" placeholder="Tu Nombre" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Tu Email" required />
            </div>
            <div className="form-group">
              <select>
                <option value="">Selecciona un Servicio</option>
                <option value="tattoo">Tatuaje</option>
                <option value="piercing">Piercing</option>
                <option value="laser">Láser</option>
              </select>
            </div>
            <div className="form-group">
              <textarea placeholder="Cuéntanos tu idea..." rows={5}></textarea>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Enviar Mensaje</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
