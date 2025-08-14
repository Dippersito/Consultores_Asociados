import React from 'react';
import './CallToAction.css';

const CallToAction = () => {
  return (
    <section className="cta-section">
      {/* Elementos para el fondo visual */}
      <div className="cta-shape cta-shape-one"></div>
      <div className="cta-shape cta-shape-two"></div>

      <div className="container cta-content">
        <h2 className="cta-title">¿Listo para Potenciar tu Empresa?</h2>
        <p className="cta-text">
          Demos el siguiente paso juntos. Contáctanos para una asesoría personalizada y descubre cómo podemos ayudarte a alcanzar tus objetivos.
        </p>
        <a href="/contacto" className="cta-button">Hablemos</a>
      </div>
    </section>
  );
};

export default CallToAction;