import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Este componente no renderiza nada visual. Su única función es ejecutar un efecto.
const ScrollToTop = () => {
  // Extrae el "pathname" (ej: "/nosotros") de la ubicación actual.
  const { pathname } = useLocation();

  // Este efecto se ejecuta cada vez que el "pathname" cambia.
  useEffect(() => {
    // Hace scroll de la ventana a la posición (0, 0) - la parte superior.
    window.scrollTo(0, 0);
  }, [pathname]); // El efecto depende del pathname.

  return null; // No devuelve ningún elemento HTML.
};

export default ScrollToTop;