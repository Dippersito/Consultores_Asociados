import React, { useMemo } from 'react';
import './HeroSection.css';

const HeroSection = () => {
  const title = "Tu Mejor Aliado en\n Gestión Empresarial";

  // Dividimos el título en spans respetando saltos de línea
  const animatedTitle = useMemo(() => {
    return title.split('\n').map((line, lineIndex) => (
      <div key={lineIndex} className="hero-line">
        {line.split('').map((char, charIndex) => (
          <span 
            key={charIndex} 
            style={{ animationDelay: `${(lineIndex * line.length + charIndex) * 0.03}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    ));
  }, [title]);

  return (
    <section className="hero-section">
      <div className="hero-background-container">
        <div className="hero-content">
          <h1 className="hero-title">{animatedTitle}</h1>
          <p className="hero-subtitle">
            Impulsamos la seguridad, calidad y eficiencia de tus procesos con soluciones integrales y personalizadas.
          </p>
          <a href="/servicios" className="hero-button">Conoce Nuestros Servicios</a>
        </div>

        {/* Flecha de scroll */}
        <a href="#services-section" className="scroll-down-arrow" aria-label="Ir a la siguiente sección">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M1.646 6.646a.5.5 0 0 1 .708 0L8 12.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
