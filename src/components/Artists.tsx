import React from 'react';
import './Artists.css';
import artist1 from '../assets/images/artist1.png';

const artists = [
  { name: 'Marcus "Ink" Storm', specialty: 'Blackwork & Geometría', imgSource: artist1 },
  { name: 'Elena Black', specialty: 'Realismo & Retrato', imgSource: artist1 },
  { name: 'Kai Red', specialty: 'Tradicional Japonés', imgSource: artist1 },
];

const Artists: React.FC = () => {
  return (
    <section id="artists" className="artists section-padding">
      <div className="container">
        <div className="section-header">
          <h2>Nuestros <span className="accent-text">Artistas</span></h2>
          <p>Mentes creativas detrás de cada obra maestra.</p>
        </div>
        <div className="artists-grid">
          {artists.map((artist, index) => (
            <div key={index} className="artist-card animate-fade-in">
              <div className="artist-img">
                <img src={artist.imgSource} alt={artist.name} />
              </div>
              <div className="artist-info">
                <h3>{artist.name}</h3>
                <p className="accent-text">{artist.specialty}</p>
                <div className="social-links">
                  <span>IG</span> <span>TW</span> <span>FB</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Artists;
