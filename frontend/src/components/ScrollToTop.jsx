import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Vuelve arriba al cambiar de página. Si la dirección señala algo concreto (?ficha=… o #término), la
// página que lo muestra se encarga de llevarlo a la vista, así que aquí no se desplaza.
const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation();
  const focused = new URLSearchParams(search).has("ficha") || hash.length > 1;

  useEffect(() => {
    if (focused) return undefined;
    // Le damos unos milisegundos para que la página termine de renderizar
    const timeoutId = setTimeout(() => window.scrollTo(0, 0), 5);
    return () => clearTimeout(timeoutId);
  }, [pathname, focused]);

  return null;
};

export default ScrollToTop;
