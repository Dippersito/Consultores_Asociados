import React from 'react';
import './ServiciosHero.css';

const ServiciosHero = () => {
  return (
    <section className="servicios-hero-section">
      <div className="servicios-hero-overlay"></div>
      <div className="container servicios-hero-content">
        <h1 className="servicios-hero-title">Nuestros Servicios</h1>
        <p className="servicios-hero-subtitle">
          Soluciones integrales diseñadas para la excelencia operativa de tu empresa.
        </p>
      </div>
    </section>
  );
};

export default ServiciosHero;