import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './ContactForm.css';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setStatusMessage('Enviando...');

    emailjs.send(
      'TU_SERVICE_ID', // Reemplaza con tu Service ID de EmailJS
      'TU_TEMPLATE_ID', // Reemplaza con tu Template ID
      formData,
      'TU_PUBLIC_KEY' // Reemplaza con tu Public Key
    ).then((response) => {
      console.log('SUCCESS!', response.status, response.text);
      setStatusMessage('¡Mensaje enviado con éxito!');
      setFormData({ from_name: '', from_email: '', phone: '', subject: '', message: '' });
    }).catch((err) => {
      console.log('FAILED...', err);
      setStatusMessage('Error al enviar el mensaje. Inténtalo de nuevo.');
    });
  };
  
  const handleWhatsAppSubmit = () => {
    const { from_name, from_email, subject, message } = formData;
    const phoneNumber = '51987842466';
    let text = `*Nuevo Mensaje de Contacto*\n\n`;
    text += `*Nombre:* ${from_name}\n`;
    text += `*Email:* ${from_email}\n`;
    if (subject) text += `*Asunto:* ${subject}\n`;
    text += `*Mensaje:* ${message}`;
    
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="contact-section">
      <div className="container contact-grid">
        <div className="contact-info">
          <h2 className="contact-info-title">Información de Contacto</h2>
          <p className="contact-info-text">
            Si tienes alguna pregunta o quieres una cotización, no dudes en contactarnos.
          </p>
          <div className="info-item">
            <FaPhoneAlt className="info-icon" />
            <span>987842466 / 991334628</span>
          </div>
          <div className="info-item">
            <FaEnvelope className="info-icon" />
            <span>contacto@crc-consulting-peru.com</span>
          </div>
          <div className="info-item">
            <FaMapMarkerAlt className="info-icon" />
            <span>Arequipa, Perú</span>
          </div>
        </div>

        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="from_name">Nombre Completo</label>
            <input type="text" id="from_name" name="from_name" value={formData.from_name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="from_email">Correo Electrónico</label>
            <input type="email" id="from_email" name="from_email" value={formData.from_email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="subject">Asunto</label>
            <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="message">Mensaje</label>
            <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
          </div>
          {statusMessage && <p className="status-message">{statusMessage}</p>}
          <div className="button-group">
            <button type="button" onClick={handleEmailSubmit} className="submit-button email">Enviar por Correo</button>
            <button type="button" onClick={handleWhatsAppSubmit} className="submit-button whatsapp">
              <FaWhatsapp /> Enviar por WhatsApp
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;