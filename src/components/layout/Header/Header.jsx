import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './Header.css';
import logo from '../../../assets/images/logo-white.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Cierra el menú móvil cada vez que se cambia de página
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // 👇 1. Función para manejar el clic en el enlace de "Inicio"
  const handleNavLinkClick = (e, path) => {
    // Si hacemos clic en el enlace de la página actual, hacemos scroll hacia arriba
    if (location.pathname === path) {
      e.preventDefault(); // Prevenimos la navegación por defecto
      window.scrollTo({
        top: 0,
        behavior: 'smooth' // Hacemos el scroll suave
      });
    }
    // Si es un enlace diferente, el componente ScrollToTop se encargará
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container container">
        {/* 👇 2. Aplicamos el onClick al logo también */}
        <NavLink to="/" className="header-logo" onClick={(e) => handleNavLinkClick(e, '/')}>
          <img src={logo} alt="CRC Consultores Logo" />
        </NavLink>
        <nav className={`header-nav ${isMenuOpen ? 'is-open' : ''}`}>
          {/* 👇 3. Aplicamos el onClick a cada enlace */}
          <NavLink to="/" onClick={(e) => handleNavLinkClick(e, '/')}>Inicio</NavLink>
          <NavLink to="/nosotros" onClick={(e) => handleNavLinkClick(e, '/nosotros')}>Nosotros</NavLink>
          <NavLink to="/servicios" onClick={(e) => handleNavLinkClick(e, '/servicios')}>Servicios</NavLink>
          <NavLink to="/contacto" onClick={(e) => handleNavLinkClick(e, '/contacto')}>Contacto</NavLink>
        </nav>
        <button
          className="header-hamburger"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Abrir menú"
        >
          {isMenuOpen ? <>&times;</> : <>&#9776;</>}
        </button>
      </div>
    </header>
  );
};

export default Header;