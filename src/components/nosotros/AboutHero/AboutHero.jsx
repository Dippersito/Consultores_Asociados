import React, { useEffect, useRef, useState } from 'react';
import './AboutHero.css';
import aboutHeroImage from '../../../assets/images/foto3.jpg';

const AboutHero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="about-hero-section"
      style={{ backgroundImage: `url(${aboutHeroImage})` }}
    >
      <div className="about-hero-overlay"></div>
      <div className={`container about-hero-content ${isVisible ? 'visible' : ''}`}>
        <h1 className="about-hero-title">Sobre Nosotros</h1>
        <p className="about-hero-subtitle">
          Impulsamos la excelencia con un compromiso inquebrantable.
        </p>
        <a href="/contacto" className="about-hero-button">Contacta Ahora</a>
      </div>
    </section>
  );
};

export default AboutHero;
