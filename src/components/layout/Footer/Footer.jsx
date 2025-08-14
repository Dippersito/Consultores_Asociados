import React from 'react';
import { NavLink } from 'react-router-dom';
import './Footer.css';
import logo from '../../../assets/images/logo-white.png'; // Usamos un logo blanco
import { FaLinkedin, FaFacebookSquare, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container container">
        
        {/* --- Columna 1: Marca y Redes Sociales --- */}
        <div className="footer-column footer-brand">
          <img src={logo} alt="CRC Consultores Logo" className="footer-logo" />
          <p className="footer-slogan">Tu mejor aliado en Gestión Empresarial.</p>
          <div className="footer-socials">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookSquare /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>

        {/* --- Columna 2: Navegación Rápida --- */}
        <div className="footer-column footer-links">
          <h4 className="footer-heading">Navegación</h4>
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/nosotros">Nosotros</NavLink>
          <NavLink to="/servicios">Servicios</NavLink>
          <NavLink to="/contacto">Contacto</NavLink>
        </div>

        {/* --- Columna 3: Información de Contacto --- */}
        <div className="footer-column footer-contact">
          <h4 className="footer-heading">Contáctanos</h4>
          <p><strong>Teléfonos:</strong> 987842466 - 991334628</p>
          <p><strong>Email:</strong> contacto@crc-consulting-peru.com</p>
          <p><strong>Ubicación:</strong> Arequipa, Perú</p>
        </div>

      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} CRC Consultores & Asociados. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;