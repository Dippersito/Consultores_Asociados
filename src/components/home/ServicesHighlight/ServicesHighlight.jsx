import React from 'react';
import './ServicesHighlight.css';

// Importamos los íconos que usaremos
import { FaShieldAlt, FaChalkboardTeacher, FaUsers } from 'react-icons/fa';

// Actualizamos los servicios para que coincidan con la imagen de referencia
const services = [
    { 
      icon: <FaShieldAlt />,
      title: "Sistemas Integrados de Gestión", 
      description: "Asesoría, implementación y auditorías en Calidad, Seguridad y Salud Ocupacional y Medio Ambiente."
    },
    { 
      icon: <FaChalkboardTeacher />,
      title: "Capacitación y Formación", 
      description: "Programas formativos en Seguridad y Salud Ocupacional, Gestión de Calidad, Lean Six Sigma, y más."
    },
    { 
      icon: <FaUsers />,
      title: "Gestión del Talento Humano", 
      description: "Reclutamiento, selección de personal, evaluación de desempeño y diseño de esquemas salariales a medida."
    },
];

const ServicesHighlight = () => {
  return (
    <section id="services-section" className="services-highlight">
      <div className="container">
        <h2 className="section-title">Nuestras Soluciones Clave</h2>
        <p className="section-intro">
          Ofrecemos una gama de servicios diseñados para la excelencia operativa.
        </p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-description">{service.description}</p>
              <a href="/servicios" className="service-card-link">Conocer más</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesHighlight;