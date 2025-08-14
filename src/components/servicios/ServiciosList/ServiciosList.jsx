import React, { useState, useEffect, useRef } from 'react';
import './ServiciosList.css';
// Importa las imágenes que usarás para cada servicio
import sigImage from '../../../assets/images/foto1.jpg';
import mejoraImage from '../../../assets/images/foto2.jpg';
import talentoImage from '../../../assets/images/foto3.jpg';
import logisticaImage from '../../../assets/images/foto4.jpg';
import capacitacionImage from '../../../assets/images/foto5.jpg';
import controlImage from '../../../assets/images/foto6.jpg';
import planificacionImage from '../../../assets/images/foto1.jpg';
import otrosImage from '../../../assets/images/foto2.jpg';

const servicesData = [
  {
    title: "Sistemas Integrados de Gestión",
    description: "Asesoría, implementación y auditorías en Calidad, Seguridad y Salud Ocupacional y Medio Ambiente.",
    image: sigImage,
  },
  {
    title: "Mejora de Procesos",
    description: "Diagnóstico y Evaluación de procesos, Implementación de Lean Six Sigma y Mejora Continua de Procesos.",
    image: mejoraImage,
  },
  {
    title: "Gestión del Talento Humano",
    description: "Reclutamiento y selección de personal, Evaluación de desempeño, Medición del clima laboral y Diseño de esquemas salariales.",
    image: talentoImage,
  },
  {
    title: "Gestión Logística",
    description: "Inventarios periódicos, Homologación de proveedores, Selección y Evaluación de proveedores, y Auditorías a compras y almacenes.",
    image: logisticaImage,
  },
  {
    title: "Capacitación y Formación",
    description: "Entrenamientos en Seguridad y Salud Ocupacional, Gestión de Calidad, Lean Six Sigma, Gestión de inventarios y Abastecimiento, entre otros.",
    image: capacitacionImage,
  },
  {
    title: "Sistemas de Gestión y Control",
    description: "Sistemas personalizados de gestión y control para el monitoreo de procesos clave.",
    image: controlImage,
  },
  {
    title: "Planificación Estratégica",
    description: "Diseño y ejecución de estrategias para el cumplimiento de objetivos a largo plazo. Implementación y análisis de KPI's.",
    image: planificacionImage,
  },
  {
    title: "Otros Servicios",
    description: "Nos adecuamos a tus necesidades. Diseñamos soluciones a la medida para tus requerimientos específicos.",
    image: otrosImage,
  },
];

const ServiciosList = () => {
  const [activeImage, setActiveImage] = useState(servicesData[0].image);
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index, 10);
            setActiveImage(servicesData[index].image);
            setActiveIndex(index);
          }
        });
      },
      { threshold: 0.5 }
    );

    const currentRefs = itemRefs.current;
    currentRefs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      currentRefs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section 
      className="servicios-list-section"
      style={{ backgroundImage: `url(${activeImage})` }}
    >
      <div className="servicios-background-overlay"></div>
      <div className="container">
        <div className="servicios-section-header">
          <h2 className="servicios-section-title">Nuestros Servicios</h2>
          <p className="servicios-section-subtitle">
            Soluciones integrales para optimizar tu organización
          </p>
        </div>
        
        <div className="servicios-list-grid">
          <div className="servicios-text-column">
            {servicesData.map((service, index) => (
              <div
                className={`service-item ${activeIndex === index ? 'active' : ''}`}
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                data-index={index}
              >
                <div className="service-item-content">
                  <h3 className="service-item-title">{service.title}</h3>
                  <p className="service-item-description">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="servicios-sticky-column">
            <div className="servicios-image-container">
              {servicesData.map((service, index) => (
                <img 
                  key={index}
                  src={service.image} 
                  alt={service.title} 
                  className={`service-image ${activeImage === service.image ? 'visible' : ''}`} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiciosList;