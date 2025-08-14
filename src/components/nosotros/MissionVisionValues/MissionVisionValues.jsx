import React, { useState, useEffect, useCallback } from 'react';
import './MissionVisionValues.css';
import { FaBullseye, FaEye, FaCheckSquare } from 'react-icons/fa'; // Importamos íconos

const mvvData = [
  {
    key: 'mision',
    title: 'Misión',
    icon: <FaBullseye />,
    content: 'Maximizamos el valor para nuestros clientes brindando servicios de asesoría y consultoría de alta calidad en seguridad, salud ocupacional, medio ambiente y gestión empresarial, comprometidos con la excelencia, la innovación y el desarrollo sostenible.'
  },
  {
    key: 'vision',
    title: 'Visión',
    icon: <FaEye />,
    content: 'Ser la empresa líder en consultoría y asesoría integral para la implementación de Sistemas de Gestión y Mejora Continua, reconocidos por nuestra capacidad de innovación, compromiso con el bienestar de las personas y el medio ambiente, y nuestra contribución a la sostenibilidad y competitividad de nuestros clientes en un entorno global en constante cambio.'
  },
  {
    key: 'valores',
    title: 'Valores',
    icon: <FaCheckSquare />,
    content: [
      'Compromiso con la excelencia',
      'Enfoque en la seguridad y sostenibilidad',
      'Innovación y mejora continua',
      'Transparencia y ética profesional'
    ],
  },
];

const MissionVisionValues = () => {
  const [activeTab, setActiveTab] = useState(mvvData[0].key);

  // Función para cambiar a la siguiente pestaña
  const nextTab = useCallback(() => {
    const currentIndex = mvvData.findIndex(tab => tab.key === activeTab);
    const nextIndex = (currentIndex + 1) % mvvData.length;
    setActiveTab(mvvData[nextIndex].key);
  }, [activeTab]);

  // Efecto para el auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      nextTab();
    }, 10000); // Cambia cada 10 segundos

    // Limpiamos el intervalo cuando el componente se desmonta para evitar fugas de memoria
    return () => clearInterval(interval);
  }, [nextTab]);

  return (
    <section className="mvv-section">
      <div className="container">
        {/* Contenedor principal para el borde amarillo y redondeado */}
        <div className="mvv-container">
          <div className="mvv-tabs">
            {mvvData.map((tab) => (
              <button
                key={tab.key}
                className={`mvv-tab-button ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.icon}
                <span>{tab.title}</span>
              </button>
            ))}
          </div>

          <div className="mvv-content-box">
            {mvvData.map((tab) => (
              <div
                key={tab.key}
                className={`mvv-content ${activeTab === tab.key ? 'active' : ''}`}
              >
                {tab.key === 'valores' ? (
                  <div className="valores-grid">
                    {tab.content.map((valor, index) => (
                      <div key={index} className="valor-item">
                        <FaCheckSquare className="valor-icon" />
                        {valor}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>{tab.content}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionValues;