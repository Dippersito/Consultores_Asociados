import React from 'react';
import './AboutContent.css';
import aboutImage from '../../../assets/images/foto4.jpg'; 

const AboutContent = () => {
  return (
    <section className="about-content-section">
      <div className="container about-content-grid">
        <div className="about-text-content">
          <h2 className="about-title">Impulsando la seguridad y la eficiencia</h2>
          <p className="about-description">
            En CRC Consultores y Asociados, ofrecemos soluciones integrales en asesoría y consultoría, enfocándonos en impulsar la seguridad, la calidad y la eficiencia en cada uno de los procesos de nuestros clientes.
          </p>
          <p className="about-description">
            Con un equipo de expertos, nos enfocamos en impulsar a nuestros clientes al logro de sus objetivos mediante soluciones integradas y personalizadas, que fortalezcan sus procesos y optimicen recursos contribuyendo a un entorno laboral seguro y responsable.
          </p>
        </div>
        <div className="about-image-container">
          <img src={aboutImage} alt="Equipo de CRC Consultores" className="about-image" />
        </div>
      </div>
    </section>
  );
};

export default AboutContent;