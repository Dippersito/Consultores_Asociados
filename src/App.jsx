// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom'; // <-- Importar
import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import WhatsAppButton from './components/common/WhatsAppButton/WhatsAppButton';
import ScrollToTop from './components/common/ScrollToTop/ScrollToTop'; 

// Importaremos las páginas que crearemos en el siguiente paso
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';

function App() {
  
  return (
    <div className="app">
      <Header />
      <div className="background-wrapper"> {/* <-- Envolvemos el contenido principal */}
        <ScrollToTop /> {/* 👈 2. Añadir el componente aquí */}
        <main className="main-content">
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/nosotros" element={<AboutPage />} />
          <Route path="/servicios" element={<ServicesPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <WhatsAppButton />
    </div>
  );
}

export default App;