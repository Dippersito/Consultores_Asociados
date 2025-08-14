import React from 'react';
import './TeamSection.css';
// Placeholder para las fotos, reemplaza con fotos reales.
import leslieImage from '../../../assets/images/foto6.jpg';
import rodolfoImage from '../../../assets/images/foto6.jpg';
import mauricioImage from '../../../assets/images/foto6.jpg';
import carlosImage from '../../../assets/images/foto6.jpg';
import karinaImage from '../../../assets/images/foto6.jpg';
import deabyImage from '../../../assets/images/foto6.jpg';

const teamMembers = [
  {
    name: "Leslie Calizaya E.",
    title: "Ingeniera Industrial, Máster en Dirección de RRHH",
    description: "Ingeniera Industrial con más de 10 años de experiencia en el área de Gestión Humana. Especialista en Administración, Desarrollo del Talento Humano y Relaciones Laborales. Docente a nivel universitario.",
    image: leslieImage,
  },
  {
    name: "Rodolfo Cojoma V.",
    title: "Profesional en Gestión de Sistemas de Información",
    description: "Profesional en gestión de sistemas de información con amplia experiencia en el sector industrial. Especialista en optimizar procesos productivos, mejorar la calidad de la información y facilitar la toma de decisiones estratégicas.",
    image: rodolfoImage,
  },
  {
    name: "Mauricio Cáceres A.",
    title: "Ingeniero Industrial, Especialista en SIG",
    description: "Especialista con más de 15 años de trayectoria en Calidad, Medio Ambiente, Seguridad y Sistemas Integrados de Gestión (ISO 9001, ISO 14001, ISO 45001).",
    image: mauricioImage,
  },
  {
    name: "Carlos Rosado D.",
    title: "Ingeniero Químico, Lean Six Sigma Black Belt",
    description: "Ingeniero Químico con más de 15 años de experiencia en la industria del cemento. Certificado como Lean Six Sigma Black Belt por ASQ.",
    image: carlosImage,
  },
  {
    name: "Karina Ponce B.",
    title: "Ingeniera Industrial, MBA",
    description: "Ingeniera Industrial con más de 13 años de experiencia en el campo logístico. Especialista en gestión de proveedores y procesos de procura.",
    image: karinaImage,
  },
  {
    name: "Deaby Cornejo T.",
    title: "Ingeniero de Sistemas, Consultor SAP",
    description: "Ingeniero de Sistemas con más de 12 años de experiencia en el rubro logístico. Experto en cadena de suministros y gestión de almacenes e inventarios.",
    image: deabyImage,
  },
];

const TeamSection = () => {
  return (
    <section className="team-section">
      <div className="team-section-header">
        <h2 className="team-section-title">Nuestro Equipo</h2>
        <p className="team-section-subtitle">
          Conoce a los profesionales detrás de tus soluciones.
        </p>
      </div>
      
      <div className="team-carousel-container">
        <div className="team-carousel">
          {/* Triplicamos los elementos para un carrusel más suave */}
          {[...teamMembers, ...teamMembers, ...teamMembers].map((member, index) => (
            <div className="team-member-card" key={index}>
              <img src={member.image} alt={member.name} className="team-member-image" />
              <h3 className="team-member-name">{member.name}</h3>
              <p className="team-member-title">{member.title}</p>
              <p className="team-member-description">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;