import React from 'react';
import './FeatureSection.css';
// La foto que mencionaste. Asegúrate que esté en la ruta correcta.
import featureImage from '../../../assets/images/foto1.jpg';

const FeatureSection = () => {
  return (
    <section className="feature-section">
      <div className="container feature-grid">
        <div className="feature-image-container">
          <img src={featureImage} alt="Experto en almacenaje y logística" className="feature-image" />
        </div>
        <div className="feature-content">
          <h2 className="feature-title">
            Calidad, Seguridad y Eficiencia en Cada Proceso
          </h2>
          <p className="feature-description">
            Con un equipo de expertos, nos enfocamos en impulsar a nuestros clientes al logro de sus objetivos mediante soluciones integradas y personalizadas que optimicen sus recursos.
          </p>
          <a href="/nosotros" className="feature-button">Conoce Nuestra Filosofía</a>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;